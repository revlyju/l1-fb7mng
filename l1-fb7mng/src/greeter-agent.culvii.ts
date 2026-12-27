import { MultiAgentEngine, createAgentModelConfigFromRef } from '@culvii/kit';

const MODEL_CREDENTIAL_ID = '93dd08ed-1766-41d1-bf29-feed09f31cec';
const MODEL = createAgentModelConfigFromRef('gemini/gemini-3.8-flash', MODEL_CREDENTIAL_ID);

function createGreeterAgent() {
  return new MultiAgentEngine({
    id: 'build-project',
    name: 'Build Project',
    role: 'primary',
    description: 'Project builder.',
    systemPrompt: 'Help define a project using the supplied project name and owner. Clearly summarize the project and identify its owner.',
    model: MODEL,
    permissions: {
      default: {
        '*': 'ask',
        read_file: 'approve',
        delete_file: 'deny',
      },
    },
  });
}

createGreeterAgent();
