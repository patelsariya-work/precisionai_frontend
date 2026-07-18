import os
import emoji

def remove_emojis_from_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Remove emojis
        clean_content = emoji.replace_emoji(content, replace='')
        
        # Also clean up double spaces that might be left behind, e.g. "  " -> " "
        # but be careful not to mess up indentation. Actually, let's just do a simple replacement for "  " where it's not at the start of a line.
        # It's safer to just remove emojis.
        
        if content != clean_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(clean_content)
            print(f"Cleaned: {filepath}")
    except Exception as e:
        # Ignore files that can't be read as utf-8 (images, etc)
        pass

def process_directory(directory):
    for root, dirs, files in os.walk(directory):
        if '.git' in root or 'node_modules' in root or '__pycache__' in root or 'venv' in root or '.venv' in root:
            continue
        for file in files:
            if file.endswith(('.py', '.js', '.jsx', '.ts', '.tsx', '.md', '.html', '.css', '.json', '.yml', '.yaml')):
                remove_emojis_from_file(os.path.join(root, file))

if __name__ == '__main__':
    process_directory('.')
