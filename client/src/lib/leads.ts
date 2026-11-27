export type LeadProfile = {
  id: string;
  name: string;
  role: string;
  summary: string;
  biography: string[];
  contribution?: {
    heading: string;
    paragraphs: string[];
  };
};

export const leads: LeadProfile[] = [
  {
    id: 'anna-herrmann',
    name: 'Anna Herrmann',
    role: 'Artistic Director / Joint CEO',
    summary: 'Anna is a trauma-informed facilitator, artistic leader and trained coach with over 30 years’ experience in theatre and social change.',
    biography: [
      'Anna is a trauma-informed facilitator, artistic leader and trained coach with over 30 years’ experience in theatre and social change. Since joining Clean Break in 2002, she has led theatre and participation work with women affected by the criminal justice system, bringing together creative practice, arts education and a commitment to social change.',
    ],
  },
  {
    id: 'jacqueline-stewart',
    name: 'Jacqueline Stewart',
    role: 'Head of Participation',
    summary: 'Jacqueline’s trauma-informed creative practice centres women’s agency and participation, informed by her commitment to social justice and anti-racism.',
    biography: [
      'Jacqueline’s trauma-informed creative practice centres women’s agency and participation, informed by her commitment to social justice and anti-racism. She creates supportive spaces for women affected by the criminal justice system and brings training in counselling and racial trauma. Jacqueline was Clean Break’s Deputy CEO from 2023–2026.',
    ],
  },
  {
    id: 'tracey-anderson',
    name: 'Tracey Anderson',
    role: 'Support Manager',
    summary: 'Tracey brings together community arts, theatre and support practice, drawing on her work at Clean Break since 2006.',
    biography: [
      'Tracey brings together community arts, theatre and support practice, drawing on her work at Clean Break since 2006. A trauma-informed photographer with an MA in Theatre for Development, she explores creativity as a tool for communication. Her experience also includes training the Metropolitan Police in race relations and hate crime.',
    ],
  }
];
