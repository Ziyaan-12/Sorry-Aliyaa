import photoSec2 from '../assets/photo-sec2.jpg'
import photoSec4 from '../assets/photo-sec4.jpg'
import type { ChecklistItem, PolaroidData, ScrapbookContent } from '../types/scrapbook'

export const DEFAULT_CONTENT: ScrapbookContent = {
  coverLabel: 'Something I made for you ♡',
  coverHeading: 'A little book about you...',
  coverSubtitle:
    "Some things are difficult to explain through messages. So I thought I'd put my heart into something a little different.",
  coverDateNote: 'page 01 · written slowly, for you',
  coverCta: 'Open your little scrapbook →',

  sec2Heading: "There's something I wish I could explain...",
  sec2Body: `I know something from my past has made you question why I'm with you.

And honestly, I wish I could make you understand what's in my heart without having to keep explaining myself.

Yes, I liked someone years ago. And yes, that person happened to have the same name as you.

But that's where the similarity ends.

Those feelings belong to a different time in my life. They have nothing to do with why I wanted to be with you.

I didn't come into your life looking for someone with a familiar name.

I came into your life because I wanted YOU.`,
  sec2MarginNote: 'please read this slowly ♡',

  sec3Heading: "You're not someone from my past.",
  sec3NoteOne:
    "That was a chapter from years ago. It doesn't define what I feel today.",
  sec3NoteTwo: `And then there's you.

Your own personality, your own little habits, your own way of talking, your own humour and your own beautiful way of caring.`,
  sec3Statement:
    "I don't want someone who reminds me of another person. I want the person who is YOU.",
  sec3Annotation: "There's no comparison. There never should have been one. ♡",

  sec4Heading: "It's the little things about you...",
  sec4Items: [
    {
      id: 'nature',
      title: 'Your nature',
      body: "There's something about the person you are that makes me want to know you more every day.",
    },
    {
      id: 'talk',
      title: 'The way you talk',
      body: 'Even the simplest conversations with you have a way of becoming my favourite part of the day.',
    },
    {
      id: 'humour',
      title: 'Your humour',
      body: 'I love how you make me laugh. I hope we get to share countless more silly moments.',
    },
    {
      id: 'care',
      title: 'The way you care',
      body: 'I notice the little things. Your thoughtfulness, your effort and the way you make people feel.',
    },
    {
      id: 'feel',
      title: 'How I feel with you',
      body: "And perhaps that's the hardest thing to explain. I simply love being with you.",
    },
  ],
  sec4ClosingLine: 'These are just a few reasons. I could keep writing...',

  sec5Heading: 'Remember what I told you when we started?',
  sec5Promise:
    "No matter what happens, no matter how far you go, I'll still try to get to you so we can be together.",
  sec5FollowUp: "I meant those words when I said them. I haven't forgotten them now.",
  sec5SmallNote:
    "I don't want it to be just a sentence I once said. I want my actions to show you what those words mean.",

  sec6Heading: "Things I'd love to do with you...",
  sec6Subtitle: 'Nothing extravagant. Just little things that would make lovely memories.',
  sec6ListTitle: 'Our little 2027 bucket list ♡',
  sec6BottomNote: "Hopefully, we'll get to tick these off together. ♡",

  sec7Heading: 'If I could tell you one last thing...',
  sec7Letter: `I know I've tried explaining myself, and maybe I haven't found the right words yet.

I'm sorry that something from my past made you question what we have.

I never wanted you to feel like you're being compared to somebody else. You deserve to be loved for exactly who you are.

I love your nature, the way you talk, your humour, the way you care and the way I feel when I'm with you.

I don't want you to think that you're here because of a name. I want you here because you're you.

I know I can't force you to believe me, and I don't expect a few paragraphs to change how you feel.

I just wish you could see my intentions for what they really are.

I wanted to build something with you. I still hope we get that chance.

And that promise I made at the beginning? I still mean it.

Take your time. Your feelings matter to me too.`,
  sec7Signature: 'Yours, with all my heart. ♡',

  sec8SmallHeading: 'Before you close this little book...',
  sec8Question: 'Would you give us another chance? ♡',
  sec8YesMessage: `Then let's write some more beautiful pages together. ♡

I don't need everything to be perfect.

I just want the chance to keep learning about you, laughing with you, making silly memories and building something that feels right for both of us.

And wherever life takes us, I'll keep remembering that promise I made to you.

Here's to little adventures, long conversations, silly jokes, warm hugs and all the memories we haven't made yet.

You would make me really happy. ❤️`,
  sec8YesClosing: 'To more chapters, if you want them.',
  sec8NoMessage:
    'I understand. Thank you for reading my little scrapbook. I respect how you feel. ♡',
}

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: 'plan-1', text: 'Go on a proper little date.', checked: false },
  { id: 'plan-2', text: 'Watch the sunset together.', checked: false },
  { id: 'plan-3', text: 'Take silly pictures together.', checked: false },
  { id: 'plan-4', text: 'Have a movie night.', checked: false },
  { id: 'plan-5', text: 'Explore a new place together.', checked: false },
  { id: 'plan-6', text: 'Try a new food together.', checked: false },
  { id: 'plan-7', text: 'Make a playlist of our favourite songs.', checked: false },
  { id: 'plan-8', text: 'Celebrate little achievements together.', checked: false },
  { id: 'plan-9', text: 'Make memories we will talk about for years.', checked: false },
  { id: 'plan-10', text: 'Keep choosing each other, even on difficult days.', checked: false },
]

export const DEFAULT_POLAROIDS: Record<string, PolaroidData> = {
  letter: {
    id: 'letter',
    imageDataUrl: photoSec2,
    caption: 'a photo of you i keep smiling at',
    dateNote: 'my favourite view ♡',
  },
  littleThings: {
    id: 'littleThings',
    imageDataUrl: photoSec4,
    caption: 'one of my favourite moments',
    dateNote: 'always so pretty ♡',
  },
  bucketList: {
    id: 'bucketList',
    imageDataUrl: null,
    caption: 'for the photos we have not taken yet',
    dateNote: 'tap to add photo',
  },
}
