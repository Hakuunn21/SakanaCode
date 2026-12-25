mod runtime;

use runtime::AppRuntime;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let _ = env_logger::Builder::from_env(env_logger::Env::default().default_filter_or("info"))
        .try_init();

    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .manage(AppRuntime::new())
        .invoke_handler(tauri::generate_handler![
            runtime::get_app_info,
            runtime::save_settings,
            runtime::list_sessions,
            runtime::list_dir,
            runtime::read_workspace_file,
            runtime::start_session,
            runtime::send_message,
            runtime::interrupt_turn,
            runtime::compact_session,
            runtime::shutdown_session,
        ])
        .run(tauri::generate_context!())
        .expect("error while running xxxxx");
}
