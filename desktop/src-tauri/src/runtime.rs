use std::fs;
use std::path::{Path, PathBuf};
use std::sync::Arc;

use sakanacode_core::agent::{AgentState, UiKind};
use sakanacode_core::client::{LlmClient, DEFAULT_MODEL};
use sakanacode_core::credentials;
use sakanacode_core::engine::EngineBuilder;
use sakanacode_core::policy::Policy;
use sakanacode_core::providers;
use sakanacode_core::session::client::{Conversation, Submitter};
use sakanacode_core::session::store::SessionStore;
use serde::{Deserialize, Serialize};
use tauri::{AppHandle, Emitter, State};
use tokio::sync::{oneshot, Mutex};

const MAX_PREVIEW_BYTES: usize = 512 * 1024;

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum PermissionMode {
    WorkspaceWrite,
    ReadOnly,
    FullAccess,
}

impl Default for PermissionMode {
    fn default() -> Self {
        Self::WorkspaceWrite
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct RuntimeSettings {
    pub base_url: String,
    pub model: String,
    pub effort: String,
    pub web_search: bool,
}

impl RuntimeSettings {
    fn from_defaults() -> Self {
        let provider = providers::active();
        let base_url = provider.resolved_base_url();
        let model = std::env::var("SAKANA_MODEL").unwrap_or_else(|_| DEFAULT_MODEL.to_owned());
        let effort = std::env::var("SAKANA_REASONING_EFFORT").unwrap_or_else(|_| "high".to_owned());
        Self {
            base_url,
            model,
            effort,
            web_search: true,
        }
    }
}

struct ActiveSession {
    session_id: String,
    cwd: PathBuf,
    submitter: Submitter,
    shutdown_tx: Option<oneshot::Sender<()>>,
}

pub struct AppRuntime {
    store: Arc<SessionStore>,
    settings: Mutex<RuntimeSettings>,
    active: Mutex<Option<ActiveSession>>,
    default_cwd: PathBuf,
}

impl AppRuntime {
    pub fn new() -> Self {
        let default_cwd = std::env::current_dir()
            .ok()
            .and_then(|p| {
                if p.ends_with("src-tauri") {
                    p.parent().and_then(Path::parent).map(Path::to_path_buf)
                } else if p.ends_with("desktop") {
                    p.parent().map(Path::to_path_buf)
                } else {
                    Some(p)
                }
            })
            .unwrap_or_else(|| PathBuf::from("."));

        Self {
            store: Arc::new(SessionStore::open_default()),
            settings: Mutex::new(RuntimeSettings::from_defaults()),
            active: Mutex::new(None),
            default_cwd,
        }
    }

    fn resolve_api_key() -> Option<String> {
        let provider = providers::active();
        provider
            .api_key_from_env()
            .or_else(credentials::load_api_key)
    }

    async fn build_client(&self) -> Result<LlmClient, String> {
        let api_key = Self::resolve_api_key()
            .ok_or_else(|| "API キーが未設定です。右上の Settings から設定してください。".to_owned())?;
        let cfg = self.settings.lock().await.clone();
        Ok(LlmClient::new_http(cfg.base_url, api_key, cfg.model)
            .with_reasoning_effort(&cfg.effort)
            .with_web_search(cfg.web_search)
            .with_retry()
            .with_client_name("xxxxx-desktop"))
    }
}

#[derive(Clone, Debug, Serialize)]
pub struct AppInfo {
    pub os: String,
    pub arch: String,
    pub version: String,
    pub default_cwd: String,
    pub has_api_key: bool,
    pub settings: RuntimeSettings,
    pub active_session_id: Option<String>,
    pub active_cwd: Option<String>,
}

#[derive(Clone, Debug, Deserialize)]
pub struct SaveSettingsInput {
    pub api_key: Option<String>,
    pub base_url: String,
    pub model: String,
    pub effort: String,
    pub web_search: bool,
}

#[derive(Clone, Debug, Serialize)]
pub struct SessionSummaryDto {
    pub id: String,
    pub title: String,
    pub model: String,
    pub turns: u64,
    pub updated_ms: u64,
}

#[derive(Clone, Debug, Serialize)]
pub struct DirEntryDto {
    pub name: String,
    pub path: String,
    pub is_dir: bool,
    pub size: u64,
}

#[derive(Clone, Debug, Serialize)]
pub struct FileContentDto {
    pub path: String,
    pub content: String,
    pub truncated: bool,
}

#[derive(Clone, Debug, Deserialize)]
pub struct StartSessionInput {
    pub cwd: String,
    #[serde(default)]
    pub permission_mode: PermissionMode,
    #[serde(default = "default_true")]
    pub allow_network: bool,
    pub session_id: Option<String>,
}

fn default_true() -> bool {
    true
}

#[derive(Clone, Debug, Serialize)]
pub struct StartedSessionDto {
    pub session_id: String,
    pub cwd: String,
    pub permission_mode: PermissionMode,
}

#[derive(Clone, Debug, Serialize)]
struct SessionClosedPayload {
    session_id: String,
}

fn workspace_roots(cwd: &Path) -> Vec<PathBuf> {
    let mut roots = vec![cwd.to_path_buf()];
    for ancestor in cwd.ancestors() {
        let dotgit = ancestor.join(".git");
        if dotgit.is_dir() || dotgit.is_file() {
            if ancestor != cwd {
                roots.push(ancestor.to_path_buf());
            }
            break;
        }
    }
    roots
}

fn policy_for(mode: &PermissionMode, cwd: &Path, allow_network: bool) -> Policy {
    match mode {
        PermissionMode::ReadOnly => {
            Policy::read_only(workspace_roots(cwd)).allow_network(allow_network)
        }
        PermissionMode::WorkspaceWrite => {
            Policy::workspace_write(workspace_roots(cwd)).allow_network(allow_network)
        }
        PermissionMode::FullAccess => Policy::full_access(),
    }
}

async fn make_app_info(runtime: &AppRuntime) -> AppInfo {
    let settings = runtime.settings.lock().await.clone();
    let active = runtime.active.lock().await;
    AppInfo {
        os: std::env::consts::OS.to_owned(),
        arch: std::env::consts::ARCH.to_owned(),
        version: env!("CARGO_PKG_VERSION").to_owned(),
        default_cwd: runtime.default_cwd.to_string_lossy().into_owned(),
        has_api_key: AppRuntime::resolve_api_key().is_some(),
        settings,
        active_session_id: active.as_ref().map(|s| s.session_id.clone()),
        active_cwd: active
            .as_ref()
            .map(|s| s.cwd.to_string_lossy().into_owned()),
    }
}

#[tauri::command]
pub async fn get_app_info(runtime: State<'_, AppRuntime>) -> Result<AppInfo, String> {
    Ok(make_app_info(&runtime).await)
}

#[tauri::command]
pub async fn save_settings(
    runtime: State<'_, AppRuntime>,
    input: SaveSettingsInput,
) -> Result<AppInfo, String> {
    if let Some(key) = input.api_key {
        let trimmed = key.trim();
        if !trimmed.is_empty() {
            credentials::store_api_key(trimmed)
                .map_err(|e| format!("API キーの保存に失敗しました: {e}"))?;
        }
    }
    {
        let mut settings = runtime.settings.lock().await;
        if !input.base_url.trim().is_empty() {
            settings.base_url = input.base_url.trim().to_owned();
        }
        if !input.model.trim().is_empty() {
            settings.model = input.model.trim().to_owned();
        }
        settings.effort = input.effort.trim().to_owned();
        settings.web_search = input.web_search;
    }
    Ok(make_app_info(&runtime).await)
}

#[tauri::command]
pub async fn list_sessions(
    runtime: State<'_, AppRuntime>,
    cwd: String,
) -> Result<Vec<SessionSummaryDto>, String> {
    let path = PathBuf::from(&cwd);
    if !path.is_dir() {
        return Ok(Vec::new());
    }
    let _ = runtime.store.backfill(&path);
    let rows = runtime
        .store
        .list(Some(&path))
        .map_err(|e| format!("セッション一覧の取得に失敗しました: {e}"))?;
    Ok(rows
        .into_iter()
        .map(|row| SessionSummaryDto {
            title: row.label().to_owned(),
            id: row.id,
            model: row.model,
            turns: row.turns,
            updated_ms: row.updated_ms,
        })
        .collect())
}

#[tauri::command]
pub async fn list_dir(path: String) -> Result<Vec<DirEntryDto>, String> {
    let dir = PathBuf::from(&path);
    if !dir.is_dir() {
        return Err(format!("ディレクトリが見つかりません: {path}"));
    }
    let read_dir = fs::read_dir(&dir).map_err(|e| format!("読み取りに失敗しました: {e}"))?;
    let mut entries = Vec::new();
    for entry in read_dir.flatten() {
        let name = entry.file_name().to_string_lossy().into_owned();
        if matches!(
            name.as_str(),
            ".git" | "node_modules" | "target" | ".DS_Store" | "Thumbs.db"
        ) {
            continue;
        }
        let Ok(meta) = entry.metadata() else {
            continue;
        };
        entries.push(DirEntryDto {
            name,
            path: entry.path().to_string_lossy().into_owned(),
            is_dir: meta.is_dir(),
            size: if meta.is_file() { meta.len() } else { 0 },
        });
    }
    entries.sort_by(|a, b| {
        b.is_dir
            .cmp(&a.is_dir)
            .then_with(|| a.name.to_lowercase().cmp(&b.name.to_lowercase()))
    });
    Ok(entries)
}

#[tauri::command]
pub async fn read_workspace_file(path: String) -> Result<FileContentDto, String> {
    let file_path = PathBuf::from(&path);
    if !file_path.is_file() {
        return Err(format!("ファイルが見つかりません: {path}"));
    }
    let bytes = fs::read(&file_path).map_err(|e| format!("ファイルの読み込みに失敗しました: {e}"))?;
    let truncated = bytes.len() > MAX_PREVIEW_BYTES;
    let slice = if truncated {
        &bytes[..MAX_PREVIEW_BYTES]
    } else {
        &bytes[..]
    };
    let content = String::from_utf8_lossy(slice).into_owned();
    Ok(FileContentDto {
        path,
        content,
        truncated,
    })
}

async fn stop_current_session(runtime: &AppRuntime) {
    let prev = runtime.active.lock().await.take();
    if let Some(mut session) = prev {
        if let Some(tx) = session.shutdown_tx.take() {
            let _ = tx.send(());
        }
    }
}

#[tauri::command]
pub async fn start_session(
    app: AppHandle,
    runtime: State<'_, AppRuntime>,
    input: StartSessionInput,
) -> Result<StartedSessionDto, String> {
    let cwd = PathBuf::from(&input.cwd);
    if !cwd.is_dir() {
        return Err(format!("ワークスペースディレクトリが存在しません: {}", input.cwd));
    }

    let client = runtime.build_client().await?;
    stop_current_session(&runtime).await;

    let agent_state = AgentState::default_with_client(client)
        .with_ui_kind(&UiKind::Gui)
        .with_policy(policy_for(&input.permission_mode, &cwd, input.allow_network))
        .with_cwd(&cwd)
        .with_engine_builder(EngineBuilder::builtin())
        .with_session_store(Arc::clone(&runtime.store));

    let mut conversation = match input.session_id.as_deref() {
        Some(id) if !id.trim().is_empty() => Conversation::resume_unchecked(id, agent_state)
            .map_err(|e| format!("セッションの再開に失敗しました: {e}"))?,
        _ => Conversation::spawn_unchecked(agent_state),
    };

    let session_id = conversation.session_id().to_owned();
    let submitter = conversation.submitter();
    let (shutdown_tx, mut shutdown_rx) = oneshot::channel::<()>();

    let emit_app = app.clone();
    let emit_sid = session_id.clone();
    tokio::spawn(async move {
        loop {
            tokio::select! {
                _ = &mut shutdown_rx => {
                    conversation.shutdown().await;
                    break;
                }
                maybe_event = conversation.next_event() => {
                    match maybe_event {
                        Some(event) => {
                            let _ = emit_app.emit("sakana-event", &event);
                        }
                        None => break,
                    }
                }
            }
        }
        let _ = emit_app.emit(
            "sakana-session-closed",
            SessionClosedPayload {
                session_id: emit_sid,
            },
        );
    });

    {
        let mut active = runtime.active.lock().await;
        *active = Some(ActiveSession {
            session_id: session_id.clone(),
            cwd: cwd.clone(),
            submitter,
            shutdown_tx: Some(shutdown_tx),
        });
    }

    Ok(StartedSessionDto {
        session_id,
        cwd: cwd.to_string_lossy().into_owned(),
        permission_mode: input.permission_mode,
    })
}

#[tauri::command]
pub async fn send_message(runtime: State<'_, AppRuntime>, text: String) -> Result<String, String> {
    let active = runtime.active.lock().await;
    let session = active
        .as_ref()
        .ok_or_else(|| "アクティブなセッションがありません。".to_owned())?;
    Ok(session.submitter.user_input(text))
}

#[tauri::command]
pub async fn interrupt_turn(runtime: State<'_, AppRuntime>) -> Result<(), String> {
    let active = runtime.active.lock().await;
    if let Some(session) = active.as_ref() {
        session.submitter.interrupt();
    }
    Ok(())
}

#[tauri::command]
pub async fn compact_session(runtime: State<'_, AppRuntime>) -> Result<(), String> {
    let active = runtime.active.lock().await;
    if let Some(session) = active.as_ref() {
        session.submitter.compact();
    }
    Ok(())
}

#[tauri::command]
pub async fn shutdown_session(runtime: State<'_, AppRuntime>) -> Result<(), String> {
    stop_current_session(&runtime).await;
    Ok(())
}
