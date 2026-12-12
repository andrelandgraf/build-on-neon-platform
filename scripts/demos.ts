import type { NewShowcaseApp } from '../src/db/schema';

const demos: Omit<NewShowcaseApp, 'screenshotKey' | 'screenshotUrl'>[] = [
  {
    slug: 'software-factory',
    name: 'Software Factory',
    tagline: 'Follow a Vibecastly feature from issue to preview.',
    description:
      'The hosted dashboard requires a presenter password. The repository explains how to run it locally. The agents are animated, but the pull request and preview database branch are real.',
    services: ['Postgres'],
    stack: ['Neon branches isolate schema changes', 'GitHub Actions builds the Vercel preview'],
    liveUrl: 'https://software-factory-ashen.vercel.app/',
    repoUrl: 'https://github.com/andrelandgraf/agent-ready-postgres',
    sortOrder: 6,
  },
  {
    slug: 'neon-realtime-todos',
    name: 'Neon Realtime Todos',
    tagline: 'Check off a task and watch it update in a second tab.',
    description:
      'Sign in to the same account in both tabs. Neon Realtime keeps each list in sync with Postgres. Neon Factory works on this app’s repository.',
    services: ['Postgres', 'Auth', 'Realtime'],
    stack: ['TanStack Start and TanStack DB', 'Drizzle ORM and Neon Auth'],
    liveUrl: 'https://neon-todo-six.vercel.app/',
    repoUrl: 'https://github.com/andrelandgraf/neon-todo',
    sortOrder: 7,
  },
  {
    slug: 'neon-factory',
    name: 'Neon Factory',
    tagline: 'See how a Neon Function turns Todos issues into pull requests.',
    description:
      'This is the factory behind Neon Realtime Todos. Its agents implement GitHub issues, review pull requests and fix errors reported by Sentry.',
    services: ['Postgres', 'Functions', 'AI Gateway'],
    stack: ['Postgres tracks jobs', 'Agents call models through the Neon AI Gateway'],
    liveUrl: '',
    repoUrl: 'https://github.com/andrelandgraf/neon-todo-factory',
    sortOrder: 8,
  },
  {
    slug: 'prompt-evals',
    name: 'Prompt Evals',
    tagline: 'Compare how coding agents handle the same setup prompt.',
    description:
      'Sign in to run a prompt across sandboxes and compare the scores, traces and costs for each agent.',
    services: ['Postgres', 'Functions'],
    stack: ['A Neon Function hosts the MCP server', 'Postgres stores evaluation data'],
    liveUrl: 'https://prompt-evals.vercel.app/',
    repoUrl: '',
    sortOrder: 9,
  },
  {
    slug: 'collaborative-markdown',
    name: 'Collaborative Markdown',
    tagline: 'Edit a Markdown document together in real time.',
    description:
      'Create an account or sign in to start writing. A sync engine on Neon Functions shares edits between collaborators.',
    services: ['Postgres', 'Functions'],
    stack: ['Next.js and Better Auth', 'Electric, TanStack DB and Yjs'],
    liveUrl: 'https://neon-fn-electric-test.vercel.app/',
    repoUrl: '',
    sortOrder: 10,
  },
  {
    slug: 'neon-slop-fork',
    name: 'Neon Clone (neon-slop-fork)',
    tagline: 'Explore a community console built with the public Neon API.',
    description:
      'Sign in to manage Postgres projects and branches. Open two tabs to see changes appear in both consoles.',
    services: ['Postgres', 'Realtime'],
    stack: ['Neon API for project management', 'TanStack DB for live updates'],
    liveUrl: 'https://neon-slop-fork.vercel.app/',
    repoUrl: 'https://github.com/andrelandgraf/neon-slop-fork',
    sortOrder: 11,
  },
  {
    slug: 'mastra-studio',
    name: 'Mastra Studio on Neon',
    tagline: 'Inspect agent conversations and tool calls in Mastra Studio.',
    description:
      'The hosted Studio requires an access token. Follow the repository instructions to deploy your own instance.',
    services: ['Postgres', 'Functions', 'Object Storage', 'AI Gateway'],
    stack: ['A Neon Function serves Studio assets from Object Storage', 'Mastra uses Postgres and the Neon AI Gateway'],
    liveUrl: 'https://br-patient-waterfall-ay9ddjuk-studio.compute.c-5.us-east-2.aws.neon.tech/',
    repoUrl: 'https://github.com/neon-solutions/mastra-studio',
    sortOrder: 12,
  },
  {
    slug: 'snapshots-as-checkpoints',
    name: 'Snapshots as Checkpoints',
    tagline: 'Restore the schema and data from an earlier agent prompt.',
    description:
      'Sign in to step through a coding session. Each prompt creates a checkpoint you can revisit with a Neon snapshot.',
    services: ['Postgres', 'Auth'],
    stack: ['Neon Auth and Drizzle ORM', 'Neon snapshot and restore APIs'],
    liveUrl: 'https://snapshots-as-checkpoints-demo.vercel.app/',
    repoUrl: 'https://github.com/neondatabase/snapshots-as-checkpoints-demo',
    sortOrder: 13,
  },
];

export function galleryDemos(shot: (key: string) => string): NewShowcaseApp[] {
  return demos.map((demo) => {
    const screenshotKey = `${demo.slug}-gallery-v1.png`;
    return { ...demo, screenshotKey, screenshotUrl: shot(screenshotKey) };
  });
}
