import cyclingImage from '../assets/photo_2025-06-0718.12.07.webp';
import trekkingImage from '../assets/photo_2025-06-0718.11.49.webp';
import readingImage from '../assets/photo_2025-06-0718.12.04.webp';
import runningImage from '../assets/marathon-tuffman-2024.webp';
import footballImage from '../assets/football.webp';
import gallery1 from '../assets/photo_2025-06-0718.12.06.webp';
import gallery2 from '../assets/photo_2025-06-0718.12.03.webp';
import gallery3 from '../assets/photo_2025-06-0718.11.58.webp';
import gallery4 from '../assets/photo_2025-06-0718.11.56.webp';
import gallery5 from '../assets/photo_2025-06-0718.11.54.webp';
import gallery6 from '../assets/puppy-holding.webp';

export const pursuits = [
  { label: 'Cycling', stat: '100km+ monthly', body: 'Long routes through hill country. Most product clarity arrives mid-ride, two hours in, no inbox.', image: cyclingImage, thumb: '/life/photo_2025-06-0718.12.07.webp', width: 961, height: 1280, alt: 'I’m standing beside my bike overlooking a valley in the foothills.', caption: 'Foothills, weekend route' },
  { label: 'Trekking', stat: '15+ peaks', body: 'Hidden trails over marked ones. Elevation forces a longer time horizon, useful when roadmaps feel cramped.', image: trekkingImage, thumb: '/life/photo_2025-06-0718.11.49.webp', width: 960, height: 1280, alt: 'Two hikers take a break on a wooded trail.', caption: 'Himachal, ridge line' },
  { label: 'Marathons', stat: '10+ finished', body: 'Endurance is a quieter skill than it looks. Pacing a 42k is closer to shipping a mainnet than to a sprint.', image: runningImage, thumb: '/life/marathon-tuffman-2024.webp', width: 853, height: 1280, alt: 'I’m running in the 2024 Tuffman Chandigarh Half Marathon.', caption: 'Tuffman Chandigarh, 2024' },
  { label: 'Football', stat: 'Weekly matches', body: 'Sunday side, midfield. A reminder that strategy without coordination is a slide deck.', image: footballImage, thumb: '/life/football.webp', width: 1153, height: 1364, alt: 'I’m kicking a football on a grass pitch.', caption: 'Sunday side, midfield' },
  { label: 'Reading', stat: 'Daily ritual', body: 'Self-help on weekdays, rom-coms when the week is heavy. A quiet hour with a book is where most of my long-form thinking actually happens.', image: readingImage, thumb: '/life/photo_2025-06-0718.12.04.webp', width: 961, height: 1280, alt: 'A book rests on the rocks beside a mountain river.', caption: 'Quiet hour, weekday evening' },
];

export const photos = [
  ...pursuits,
  { image: gallery1, thumb: '/life/photo_2025-06-0718.12.06.webp', alt: 'I’m on a bike at the skatepark at sunset.' },
  { image: gallery2, thumb: '/life/photo_2025-06-0718.12.03.webp', alt: 'I’m sitting on a park bench.' },
  { image: gallery3, thumb: '/life/photo_2025-06-0718.11.58.webp', alt: 'I’m standing under a race arch.' },
  { image: gallery4, thumb: '/life/photo_2025-06-0718.11.56.webp', alt: 'My reflection in a gym mirror.' },
  { image: gallery5, thumb: '/life/photo_2025-06-0718.11.54.webp', alt: 'Friends standing among pine trees.' },
  { image: gallery6, thumb: '/life/puppy-holding.webp', alt: 'I’m holding two black puppies.' },
]
