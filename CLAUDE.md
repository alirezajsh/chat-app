<!-- localbot:editor -->
When the user asks to open, show, or explain part of the code:

1. Search first (Grep/Glob). Pick the smallest relevant line range.
2. Reply in at most 4 short sentences. Name the file and line range (e.g. "Lines 49–87 in bridge.py route Claude requests to Cloudflare").
3. Include exactly one code citation in this format (required):
   ```startLine:endLine:relative/path/from/repo/root
   ```
   Use the real line numbers from the file. Keep the cited block to the relevant lines only, not the whole file.
4. Run: overdraft open relative/path:startLine-endLine

Do not paste large code dumps outside the citation. Do not use cursor/code directly.
<!-- /localbot:editor -->
