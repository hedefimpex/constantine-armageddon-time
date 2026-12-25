# Kendi bilgisayarında kurulum (Windows)

Claude Code'a bu dosyayı okut ve "KURULUM.md adımlarını birlikte yapalım" de. Her adımı kontrol ederek ilerlesin.
Skiller, ajanlar (`.claude/`) ve Blender bağlantısı (`.mcp.json`) depo klasöründe Claude Code açılınca gelir.
İlk açılışta `blender` MCP sunucusunu onaylaman istenir.

## 1. Gereken araçlar (PowerShell)

```powershell
winget install --id=astral-sh.uv -e
winget install --id=jqlang.jq -e
```

Kurduktan sonra terminali kapatıp yeniden aç.

## 2. Blender

```powershell
uvx mcp-for-blender==2.7.0 install-addon
```

Blender'da: Edit → Preferences → Add-ons → **Interface: MCP for Blender** kutusunu işaretle.
3B görünümde `N` tuşu → **MCP for Blender** sekmesi → sunucu çalışmıyorsa **Start MCP Server**.

Deneme: Claude Code'a "Blender sahnesindeki nesneleri listele" de.

## 3. Unreal Engine

Claude Code içinde:

```text
/plugin install unreal-engine-skills-for-claude-code@claude-plugins-official
```

- Unreal projesinde **ModelContextProtocol** ve **AllToolsets** eklentilerini aç, editörü yeniden başlat.
- Editör konsolunda `ModelContextProtocol.StartServer`, ardından `ModelContextProtocol.GenerateClientConfig ClaudeCode`.
- Üretilen ayar Unreal proje klasörüne yazılabilir; Claude Code'u o klasörde aç ya da ayarı bu depoya taşı.
- Eklentinin açılış kancası Git Bash ister (Git for Windows ile gelir).

Bu eklentiler Unreal sürümünde yoksa sürümünü Claude Code'a söyle. Şu anki oyunlar Unreal projesi değildir.

## 4. ACE-Step (müzik)

Python 3.11 ya da 3.12 gerekir. Bu deponun **dışında** bir klasörde:

```powershell
git clone https://github.com/ACE-Step/ACE-Step-1.5.git
cd ACE-Step-1.5
uv sync
uv run acestep-api
```

İlk çalıştırmada modeller iner (birkaç GB). Sunucu `http://127.0.0.1:8001` adresinde açık kalmalı.
`acestep` skill'inin betiği bash, curl ve jq kullanır (Git Bash).

Deneme: "Oyun için 30 saniyelik sakin bir orman müziği üret".
