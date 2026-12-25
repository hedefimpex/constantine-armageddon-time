# Eklenen Claude Code yetenekleri

| Ne | Kaynak (commit) | Not |
|---|---|---|
| Claude Code Game Studios: `agents/`, `skills/`, `docs/`, `scripts/` | github.com/Donchitos/Claude-Code-Game-Studios (abc0de7), MIT | `settings.json` (kendiliğinden çalışan kancalar ve izin listesi), `CLAUDE.md` ve `rules/` bilerek eklenmedi. `hooks/` yalnızca bazı skillerin ayar okuması için duruyor. |
| ACE-Step müzik: `skills/acestep*` | github.com/ACE-Step/ACE-Step-1.5 (2e59c9d), MIT | Çalışan bir ACE-Step API sunucusu gerekir. Örnek ayar bulut yerine `127.0.0.1:8001` olarak değiştirildi. |
| Blender MCP: `../.mcp.json` | github.com/ahujasid/blender-mcp (PyPI: mcp-for-blender 2.7.0), GPL-3.0 | Claude Code'un Blender ile aynı bilgisayarda çalışması gerekir. Eklenti: `uvx mcp-for-blender==2.7.0 install-addon`. Telemetri kapalı. |
| Sculta: `skills/sculta`, `../.mcp.json` | github.com/wrong-nebula/sculta (npm: sculta-3d 0.5.1), GPL-3.0 | Kodla 3B modelleme. Node.js 18+ yeter; bulut oturumunda da çalışır. |

Unreal Engine eklentisi (Epic Games) depoya değil, claude.ai hesabındaki eklentiler üzerinden kurulur.
Audio2Face eklenmedi: NVIDIA ekran kartı gerektirir ve hazır bir Claude skill'i yoktur.
