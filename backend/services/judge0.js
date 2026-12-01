
const axios = require('axios');

const LANGUAGE_IDS = {
  python: 71,
  javascript: 63,
};

const JUDGE0_URL =
  'https://api.onlinecompiler.io/api/judge0/submissions?base64_encoded=false&wait=true';

const executeCode = async (code, language = 'python') => {
  const apiKey = process.env.ONLINECOMPILER_API_KEY;

  if (!apiKey) {
    throw new Error('ONLINECOMPILER_API_KEY is missing from backend environment variables.');
  }

  const languageId = LANGUAGE_IDS[language];

  if (!languageId) {
    throw new Error(`Unsupported language: ${language}`);
  }

  try {
    const response = await axios.post(
      JUDGE0_URL,
      {
        language_id: languageId,
        source_code: code,
        stdin: '',
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-Auth-Token': apiKey,
        },
        timeout: 30000,
      }
    );

    const result = response.data;

    return {
      stdout: result.stdout || '',
      stderr: result.stderr || result.compile_output || '',
      statusId: result.status?.id || 0,
    };
  } catch (error) {
    const details =
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.response?.data ||
      error.message;

    console.error('OnlineCompiler API Error:', details);

    throw new Error(
      typeof details === 'string'
        ? details
        : JSON.stringify(details)
    );
  }
};

module.exports = { executeCode, LANGUAGE_IDS };
