import fs from 'fs';
let code = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');
code = code.replace(
  "              </div>\n            </div>\n          </div>\n        </div>\n      </nav>\n  );\n}",
  "              </div>\n            </div>\n            )}\n          </div>\n        </div>\n      </nav>\n  );\n}"
);
fs.writeFileSync('src/components/TopNavigation.tsx', code);
