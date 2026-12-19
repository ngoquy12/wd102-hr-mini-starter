import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['js/**/*.js'],
    extends: [js.configs.recommended], // bộ rule khuyến nghị: biến chưa khai báo, biến thừa...
    languageOptions: {
      // Hai tệp nạp bằng thẻ <script> thường, dùng chung biến toàn cục nên khai báo là script.
      sourceType: 'script',
      globals: globals.browser, // biết sẵn document, window, fetch, localStorage
    },
    rules: {
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: 'error', // bắt buộc === thay cho ==
    },
  },
]);
