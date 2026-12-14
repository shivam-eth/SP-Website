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
  { label: 'Cycling', stat: '100 km or more a month', body: 'I take my bike into the foothills at weekends.', image: cyclingImage, thumb: '/life/photo_2025-06-0718.12.07.webp', width: 961, height: 1280, alt: 'I’m standing beside my bike overlooking a valley in the foothills.', caption: 'Foothills, weekend route' },
  { label: 'Trekking', stat: '15+ peaks', body: 'I prefer the quieter trails. Most of my treks have been in Himachal.', image: trekkingImage, thumb: '/life/photo_2025-06-0718.11.49.webp', width: 960, height: 1280, alt: 'Two hikers take a break on a wooded trail.', caption: 'Himachal, ridge line' },
  { label: 'Marathons', stat: '10+ finished', body: 'I’ve learnt to pace myself over long distances.', image: runningImage, thumb: '/life/marathon-tuffman-2024.webp', width: 853, height: 1280, alt: 'I’m running in the 2024 Tuffman Chandigarh Half Marathon.', caption: 'Tuffman Chandigarh, 2024' },
  { label: 'Football', stat: 'Weekly matches', body: 'I play in midfield on Sundays.', image: footballImage, thumb: '/life/football.webp', width: 1153, height: 1364, alt: 'I’m kicking a football on a grass pitch.', caption: 'Sunday side, midfield' },
  { label: 'Reading', stat: 'Most evenings', body: 'I read self-help books on weekdays and rom-coms after a hard week.', image: readingImage, thumb: '/life/photo_2025-06-0718.12.04.webp', width: 961, height: 1280, alt: 'A book rests on the rocks beside a mountain river.', caption: 'Quiet hour, weekday evening' },
];

export const photos = [
  { image: gallery6, thumb: '/life/puppy-holding.webp', alt: 'I’m holding two black puppies.' },
  pursuits[0],
  ...pursuits.slice(2),
  { image: gallery1, thumb: '/life/photo_2025-06-0718.12.06.webp', alt: 'I’m on a bike at the skatepark at sunset.' },
  { image: gallery2, thumb: '/life/photo_2025-06-0718.12.03.webp', alt: 'I’m sitting on a park bench.' },
  { image: gallery3, thumb: '/life/photo_2025-06-0718.11.58.webp', alt: 'I’m standing under a race arch.' },
  { image: gallery4, thumb: '/life/photo_2025-06-0718.11.56.webp', alt: 'My reflection in a gym mirror.' },
  pursuits[1],
  { image: gallery5, thumb: '/life/photo_2025-06-0718.11.54.webp', alt: 'Friends standing among pine trees.' },
]
