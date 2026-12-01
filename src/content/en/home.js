// landing page / whats happening text

export const home = {
  heroTitle: 'What’s happening with data centers in Bethlehem?',
  // background video behind the title. file lives in public/clips/, with a .jpg still of the same name
  heroVideo: {
    file: 'home-hero-steelstacks.mp4',
    caption: 'Drone view of SteelStacks and the Lehigh River, Bethlehem',
    pauseLabel: 'Pause video',
    playLabel: 'Play video',
  },
  heroBody: [
    'What happens when data centers are proposed in local communities? Our project, both a student-made documentary and an educational website, shares the voices and opinions of the people who live and work in Bethlehem. We interviewed residents, local officials, and people in the industry because we believe everyone deserves to understand what’s happening in their community and to have a place in the conversation.',
  ],
  heroContext: [
    'Data centers are the buildings that power everyday technology like cloud storage and AI, and they’re being proposed across Pennsylvania at a rapid pace. The Lehigh Valley has become a focus because of its strong energy infrastructure, nearby major cities, and available land. This fall, the conversation reached Bethlehem, with a data center proposed and City Council passing the city’s first rules for them.',
  ],
  heroPoints: [
    'Made by students from Lehigh University',
    'Representing voices from people who live and work in Bethlehem',
    'Resources to help everyone join the conversation',
  ],

  documentaryTitle: 'Our Documentary',
  documentaryBody:
    'Alongside this website, our team made a short documentary from the interviews we recorded with ' +
    'Bethlehem residents, local organizers, and Lehigh professors.',
  // YouTube video ID from https://www.youtube.com/watch?v=lIZx40EjWIQ
  documentaryVideoId: 'lIZx40EjWIQ',
  documentaryVideoTitle: 'Data Center Impact on Bethlehem, a student documentary',

  timelineTitle: 'Timeline of events',
  timelineBody:
    'Key events in Bethlehem’s data center story, from the first draft rules to the latest proposals. Colors show ' +
    'whether an event is a new regulation, a development proposal, or community action, and each event links to its source.',

  learnTitle: 'Data centers, explained',
  learnItems: [
    {
      question: 'What is a data center?',
      answer: 'A data center is a building that houses and runs large computer systems. They can be as small as a closet inside an office building or as large as the hyper scale facilities that have drawn community concern.',
    },
    {
      question: 'Why are so many data centers being built?',
      answer: "As demand for cloud computing and artificial intelligence grows, data centers are becoming one of the Lehigh Valley's most controversial forms of development. Pennsylvania is aware of more than 100 proposed projects and 58 have discussed permitting with the Department of Environmental Protection.",
    },
    {
      question: 'Are there data centers in the Lehigh Valley already?',
      answer: "Yes. Even though most of the news is about new proposals, data centers already exist in the Lehigh Valley, including a larger facility in the western Lehigh County and some smaller-scale facilities in Bethlehem. There are also two smaller-scale data centers located at Lehigh University.",
    },
    {
      question: 'Why in the Lehigh Valley?',
      answer: 'It mostly comes down to power, internet connections, and land. Access to power is the main driver of where data centers go, along with nearby fiber networks and land that keeps them away from homes. Regional planners say the Lehigh Valley stands out because of strong energy and transmission infrastructure, nearby major population centers, and space available for development. Until this year, many towns also had little zoning language specific to data centers at all.',
    },
    {
      question: 'How are people being impacted?',
      answer: 'Data centers can bring tax revenue, but most of the jobs come during construction, and they raise concerns about energy and water use, utility bills, noise, and local heat. See the Community Response section of our Human-Centered AI page to hear how Bethlehem residents feel about it.',
    },
    {
      question: 'What say does the community have?',
      answer: 'More than you might think! Bethlehem can’t ban data centers, but it decides where they can go and what studies developers have to submit. Residents can speak at public meetings, like Planning Commission or City Council meetings. At the state level, the Department of Environmental Protection will not issue permits until a project has all required local approvals, so local decisions carry real weight.',
    },
  ],
};