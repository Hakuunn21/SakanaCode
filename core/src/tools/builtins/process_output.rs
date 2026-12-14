//! Bounded, draining capture for subprocess tools. Keep reading after the cap
//! so a chatty child cannot fill its pipe and stall indefinitely.

use tokio::io::{AsyncRead, AsyncReadExt};

pub(super) struct CappedCapture {
    kept: Vec<u8>,
    total: u64,
}

impl CappedCapture {
    pub(super) fn render(&self, name: &str) -> String {
        let text = String::from_utf8_lossy(&self.kept);
        let dropped = self.total - self.kept.len() as u64;
        if dropped == 0 {
            text.into_owned()
        } else {
            format!(
                "{text}\n[{name} capture capped: kept first {} of {} bytes, {dropped} bytes dropped]\n",
                self.kept.len(),
                self.total,
            )
        }
    }
}

pub(super) async fn read_capped<R>(stream: Option<R>, cap: usize) -> std::io::Result<CappedCapture>
where
    R: AsyncRead + Unpin,
{
    let mut capture = CappedCapture {
        kept: Vec::new(),
        total: 0,
    };
    let Some(mut stream) = stream else {
        return Ok(capture);
    };
    let mut chunk = vec![0u8; 8192];
    loop {
        let n = stream.read(&mut chunk).await?;
        if n == 0 {
            break;
        }
        capture.total += n as u64;
        let room = cap.saturating_sub(capture.kept.len());
        if room > 0 {
            capture.kept.extend_from_slice(&chunk[..n.min(room)]);
        }
    }
    Ok(capture)
}
