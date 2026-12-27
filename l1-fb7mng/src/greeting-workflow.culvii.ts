import { Workflow, Step } from '@culvii/kit';

function createGreetingWorkflow() {
  const trigger = new Step({
    id: 'manual-trigger',
    name: 'Manual Trigger',
    type: 'manualTrigger',
    params: {
      payloadSchema: [
        { key: 'projectName', type: 'string', displayName: 'Project Name', required: true },
        { key: 'ownerName', type: 'string', displayName: 'Owner Name', required: true },
      ],
    },
  });

  const agentStep = new Step({
    id: 'build-project',
    name: 'Build Project',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'build-project',
      prompt: '=Define the project "{{ $json.projectName }}" and identify "{{ $json.ownerName }}" as its owner.',
      autoCloseSession: true,
    },
  });

  trigger.connectTo(agentStep);

  return new Workflow({
    id: 'l1-fb7mng',
    name: 'l1-fb7mng',
    steps: [trigger, agentStep],
  });
}

createGreetingWorkflow();
