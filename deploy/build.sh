#!/bin/bash
# ═══════════════════════════════════════════════════════════════
#  AIOS — Deploy build skripts
#  Izveido deploy/aios/ → augšupielādē visu šo mapi uz servera:
#  public_html/aios/
# ═══════════════════════════════════════════════════════════════

set -e
BASE="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$BASE/deploy/aios"

echo "→ Tīra un izveido deploy/aios/ ..."
rm -rf "$OUT"
mkdir -p "$OUT/api"
mkdir -p "$OUT/admin"
mkdir -p "$OUT/screenshots"

# ── Frontend faili ────────────────────────────────────────────
echo "→ Kopē frontend failus ..."
cp "$BASE/brand/index.html"  "$OUT/index.html"
cp "$BASE/app/anketa.html"   "$OUT/anketa.html"
cp "$BASE/app/guide.html"    "$OUT/guide.html"
cp "$BASE/app/style.css"     "$OUT/style.css"
cp "$BASE/app/app.js"        "$OUT/app.js"
cp "$BASE/app/track.js"      "$OUT/track.js"

# ── Portfolio screenshots ─────────────────────────────────────
echo "→ Kopē screenshots/ ..."
cp "$BASE/brand/screenshots/"*.png "$OUT/screenshots/"

# ── config.js → automātiski nomaina uz production ─────────────
echo "→ config.js: ENV = 'production' ..."
sed "s/ENV = 'local'/ENV = 'production'/" "$BASE/app/config.js" > "$OUT/config.js"

# ── PHP API ───────────────────────────────────────────────────
echo "→ Kopē api/ ..."
cp "$BASE/deploy/api/db.php"          "$OUT/api/db.php"
cp "$BASE/deploy/api/form.php"        "$OUT/api/form.php"
cp "$BASE/deploy/api/pdf.php"         "$OUT/api/pdf.php"
cp "$BASE/deploy/api/track.php"       "$OUT/api/track.php"
cp "$BASE/deploy/api/upload-pdf.php"  "$OUT/api/upload-pdf.php"

# ── Admin panelis ─────────────────────────────────────────────
echo "→ Kopē admin/ ..."
cp "$BASE/deploy/admin/index.php"     "$OUT/admin/index.php"
cp "$BASE/deploy/admin/download.php"  "$OUT/admin/download.php"
[ -f "$BASE/deploy/admin/.htaccess" ] && cp "$BASE/deploy/admin/.htaccess" "$OUT/admin/.htaccess" && echo "→ Kopē admin/.htaccess ..."

# ── ZIP (saturs bez wrapper mapes) ───────────────────────────
echo "→ Veido aios.zip ..."
rm -f "$BASE/deploy/aios.zip"
cd "$OUT" && zip -r "$BASE/deploy/aios.zip" . -x "*.DS_Store"
echo "✓ aios.zip gatavs: deploy/aios.zip"

# ── Gatavs ───────────────────────────────────────────────────
echo ""
echo "✓ deploy/aios/ gatavs!"
echo ""
echo "  Faili:"
find "$OUT" -type f | sed "s|$OUT/||" | sort | sed 's/^/    /'
echo ""
echo "  → Augšupielādē: deploy/aios.zip → cPanel public_html/aios/ → Extract Here"
echo "  ⚠️  Faili izkārtojas TIEŠI public_html/aios/ mapē (nav wrapper mapes)"
