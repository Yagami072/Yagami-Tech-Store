import fs from 'fs';
let code = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');
const searchIndex = code.lastIndexOf('</div>');
if (searchIndex > -1) {
  // We want to insert `)}` right before `</div>\n        </div>\n      </nav>`
  code = code.replace(/<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/nav>\s*\);\s*\}/, "</div>\n            </div>\n            )}\n          </div>\n        </div>\n      </nav>\n  );\n}");
}
fs.writeFileSync('src/components/TopNavigation.tsx', code);
