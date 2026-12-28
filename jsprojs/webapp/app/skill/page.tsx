import SkillSetup from './SkillSetup';

export const metadata = {
  title: 'Skill | Socratic.bot',
  description:
    'Install socratic-skill: a portable Agent Skill for Socratic tutoring with five modes, Stuck Valve (default) or Strict, and safety-first crisis handling.',
};

export default function SkillPage() {
  return <SkillSetup />;
}
