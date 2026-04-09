#!/usr/bin/env node
/**
 * Tamás Adorjáni — CLI card
 *
 * Serve this file at /card on your site.
 * Humans can run:  curl -sL tamas.adorjani.org/card | node
 * Or pipe to sh for a quick print.
 */

const ORANGE = '\x1b[38;2;245;106;0m';
const GREY   = '\x1b[90m';
const WHITE  = '\x1b[97m';
const DIM    = '\x1b[2m';
const RESET  = '\x1b[0m';
const BOLD   = '\x1b[1m';

const lines = [
  '',
  `  ${BOLD}${WHITE}TAMÁS ADORJÁNI${RESET}`,
  `  ${ORANGE}Cloud · Full Stack · Data & Analytics${RESET}`,
  `  ${GREY}Consultant · Amsterdam · 10+ years${RESET}`,
  '',
  `  ${DIM}Email${RESET}     ${WHITE}hello@tamas.adorjani.org${RESET}`,
  `  ${DIM}LinkedIn${RESET}  ${WHITE}linkedin.com/in/tamasadorjani${RESET}`,
  `  ${DIM}GitHub${RESET}    ${WHITE}github.com/tamas7${RESET}`,
  '',
  `  ${GREY}─────────────────────────────────${RESET}`,
  `  ${DIM}Agent access:${RESET}`,
  `  ${GREY}llms.txt · /api/profile · /mcp${RESET}`,
  '',
];

console.log(lines.join('\n'));
