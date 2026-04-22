// Verified Pexels images — authentic African community context.
// URL pattern: https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg
const p = (id, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// Hero — community receiving water / borehole
export const heroImage = p(28101458);

export const programImages = {
  water: p(3079978),      // children at water pump
  food: p(9968380),       // aid worker with African children (Lagos Food Bank)
  shelter: p(14327955),   // African village houses, children
  health: p(6303603),     // doctor & patient
};

// Impact gallery — authentic, diverse real-life moments
export const gallery = [
  { src: p(28101458), alt: 'Community water borehole', caption: 'Clean water reaches Kuwadzana' },
  { src: p(21348214), alt: 'Group of African children', caption: 'Childhood, protected' },
  { src: p(33555006), alt: 'African mother and child', caption: 'Families we walk with' },
  { src: p(14327955), alt: 'Children in an African village', caption: 'Hope in every home' },
  { src: p(33033579), alt: 'Smiling African woman', caption: 'Dignity restored' },
  { src: p(6303603),  alt: 'Doctor with patient', caption: 'Mobile health clinics' },
  { src: p(9968380),  alt: 'African children with aid worker', caption: 'Food aid in action' },
  { src: p(18855928), alt: 'Mother with children in African village', caption: 'Serving Harare Metropolitan' },
  { src: p(3079978),  alt: 'Children at a water pump', caption: 'Water points, community-owned' },
];

export const storyImage = p(18855928);
export const chairmanImage = p(33844626);
