import { partnerGroups, partnerNote } from '@/lib/partner-groups';

export const dynamic = 'force-static';

export function GET() {
  const markdown = [
    '# Партнёры ПроффХим',
    'Крупнейшие партнёры ПроффХим с 2017 года.',
    partnerNote,
    '[Источник — раздел «Наши партнёры»](https://proffhim.by/o-kompanii#partners)',
    ...partnerGroups.map(({ name, items }) =>
      `## ${name}\n\n${items.map(partner => `- ${partner.name}`).join('\n')}`,
    ),
  ].join('\n\n');

  return new Response(markdown + '\n', {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
