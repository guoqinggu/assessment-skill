#!/bin/bash
# Assessment Skill Installation Script

set -e

SKILL_NAME="assessment"
SKILL_VERSION="1.0.0"
SOURCE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET_DIR="$HOME/.config/opencode/skills/$SKILL_NAME"

echo "🎯 Installing Assessment Skill v$SKILL_VERSION"
echo "=============================================="
echo ""

# Check if OpenCode config exists
if [ ! -d "$HOME/.config/opencode" ]; then
    echo "❌ Error: OpenCode configuration directory not found"
    echo "Please make sure OpenCode is installed"
    exit 1
fi

# Create skill directory
echo "📁 Creating skill directory..."
mkdir -p "$TARGET_DIR"

# Copy skill files
echo "📋 Copying skill files..."
cp "$SOURCE_DIR/SKILL.md" "$TARGET_DIR/"
cp "$SOURCE_DIR/assessment.js" "$TARGET_DIR/"

# Make executable
chmod +x "$TARGET_DIR/assessment.js"

# Create command shortcut
if [ -d "$HOME/.local/bin" ]; then
    echo "🔗 Creating command shortcut..."
    cat > "$HOME/.local/bin/assessment" << 'EOF'
#!/bin/bash
# Assessment Skill Wrapper

if [ "$1" == "--help" ] || [ "$1" == "-h" ] || [ -z "$1" ]; then
    node ~/.config/opencode/skills/assessment/assessment.js help
else
    node ~/.config/opencode/skills/assessment/assessment.js "$@"
fi
EOF
    chmod +x "$HOME/.local/bin/assessment"
    echo "   Created: assessment command"
fi

echo ""
echo "✅ Installation Complete!"
echo ""
echo "📖 Skill Location: $TARGET_DIR"
echo ""
echo "🎯 Quick Start:"
echo "   1. Create a new assessment:"
echo "      mkdir ~/my-assessment"
echo "      cd ~/my-assessment"
echo "      assessment init"
echo ""
echo "   2. Answer the setup questions"
echo ""
echo "   3. Take the assessment:"
echo "      assessment start"
echo ""
echo "📚 Documentation:"
echo "   cat $TARGET_DIR/SKILL.md"
echo ""
