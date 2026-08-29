const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldEnd = `                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>`;

const newEnd = `                                  </div>
                                </motion.div>
                                </>
                              )}
                            </AnimatePresence>`;

code = code.replace(oldEnd, newEnd);
fs.writeFileSync('src/App.tsx', code);
