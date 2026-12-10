// Data for the Indian Army sports quota page: Direct Entry Havildar and Naib Subedar (Sports), Intake Ser No 07/2026.
// Every item comes from the 15-page advertisement on joinindianarmy.nic.in (paras 1-35 and the application form).

export const DOCS = {
  advt: 'https://www.joinindianarmy.nic.in/writereaddata/Portal/Images/pdf/DIRECT_ENTRY_HAVILDAR_AND_NAIB_SUBEDAR_(SPORTS)_INTAKE_SER_NO_07_2026.pdf',
  listing: 'https://joinindianarmy.nic.in/Default.aspx?id=156&lg=eng&',
};

/** Para 2: the only postal address. */
export const ADDRESS = [
  'Directorate of PT & Sports/ ASCB',
  'Dte Gen of Integrated Training',
  'General Staff Branch',
  'IHQ of MoD (Army), Room No - 402',
  '4th Floor East Wing Zone-1, Shaurya Bhawan',
  'Thal Sena Bhawan, PO- Delhi Cantt- 110010',
];

/** Para 1 table. The list numbers Judo and Kayaking both as 12, so 24 sports end at number 23. */
export const SPORTS = [
  'Athletics',
  'Archery',
  'Basketball',
  'Boxing',
  'Diving',
  'Equestrian',
  'Football',
  'Fencing',
  'Gymnastics (Artistic)',
  'Hockey',
  'Handball',
  'Judo',
  'Kayaking & Canoeing',
  'Kabaddi',
  'Karate (Kumite)',
  'Rowing',
  'Swimming',
  'Sailing',
  'Shooting',
  'Taekwondo (Kyourgi)',
  'Volleyball',
  'Wushu (Sanshou only)',
  'Weight Lifting',
  'Wrestling',
];

/** Paras 5.1.4 and 5.2.4. */
export const RANKS = [
  {
    rank: 'Havildar',
    para: '5.1.4',
    needs: [
      'Individual sport: a medal at a Junior or Senior National Championship for your state. Or you played for India abroad.',
      'Team sport: you played for your state or for India, at Junior or Senior level.',
      'A medal at any Khelo India Games: the main Games, Youth Games or University Games.',
    ],
  },
  {
    rank: 'Naib Subedar',
    para: '5.2.4',
    needs: [
      'A medal at a World Championship or Asian Championship.',
      'A medal at the Asian Games, Commonwealth Games or a World Cup.',
      'Playing for India twice at the Asian Games, Commonwealth Games or a World Cup.',
      'Playing for India at the Olympics.',
    ],
  },
];

/** Para 8.1, minimum height for men by region (cm). */
export const MEN_HEIGHT = [
  { region: 'Western Plains (Punjab, Haryana, Delhi, Rajasthan, West UP)', cm: 170 },
  { region: 'Eastern Plains (East UP, Bihar, West Bengal, Jharkhand, Odisha)', cm: 169 },
  { region: 'Central Plains (MP, Chhattisgarh, Gujarat, Maharashtra)', cm: 168 },
  { region: 'Southern Plains (AP, Telangana, Karnataka, TN, Kerala, Goa)', cm: 166 },
  { region: 'Western Himalayan (J&K, HP, Garhwal, Kumaon)', cm: 163 },
  { region: 'Eastern Himalayan (North-East states, Darjeeling)', cm: 160 },
  { region: 'Gorkhas and Ladakhis', cm: 157 },
];

/** Para 29.1-29.10: originals to carry to the trial. */
export const TRIAL_DOCS = [
  'Two colour passport photos with a white background. Print them on photo paper. They must be less than one month older than the advertisement.',
  'All mark sheets and certificates from Class 10 up. Passed Class 10 from an open school? Also bring a school leaving certificate signed by the education officer (EO or DEO).',
  'Domicile certificate (proof of your home state) and caste certificate. Each needs your photo. The Tehsildar or District Magistrate issues them.',
  'Religion certificate from the Tehsildar or SDM. You need it only if your caste certificate does not name your religion.',
  'School character certificate from the last school or college principal.',
  'Character certificate with your photo, from the village Sarpanch or the Municipal Corporation. It must be less than six months old when you post the form.',
  'Unmarried certificate with your photo, from the same Sarpanch or Municipal Corporation. It too must be less than six months old.',
  'Left the Air Force, Navy or a government job? Bring the original discharge certificate and four self-attested copies. Still working in one? Bring an NOC, a letter from your employer saying it has no objection, plus four copies.',
  'Your own sports kit for the skill test.',
];

export const FAQ = [
  {
    q: 'Every sport in the list says "(Men)". Can a woman send this form?',
    a: 'Yes. Para 5.3 says women who meet the same requirements as men may apply. Women have their own height rule (162 cm) and their own fitness test in paras 10 and 11.',
  },
  {
    q: 'My sport is not in the list of 24. Is there any way in?',
    a: 'Note 1 under the table says "Exceptional talent" outside the listed events may also apply. The notice gives no test for what counts as exceptional, so your certificates have to make the case.',
  },
  {
    q: 'Is money taken at any step of Intake 07/2026?',
    a: 'The notice names no application fee. One small payment appears: Rs 10, only to appeal a "permanently unfit" medical result (para 30.6). It is paid by Military Receivable Order (MRO), a government payment slip. Postage and your travel to the trial are your own cost.',
  },
  {
    q: 'I was discharged from the Army before. Can I try again through sports?',
    a: 'No. Para 25 says anyone discharged from the Indian Army for any reason cannot attend the trials. People discharged from the Air Force, Navy or a government job can, if the discharge certificate has no adverse entry.',
  },
  {
    q: 'I have a tattoo. Will it stop me?',
    a: 'Para 14 allows permanent tattoos in only a few places. These are the inner forearm (elbow to wrist) and the back of the hand. Tribal tattoos that follow your tribe’s custom are also allowed. Bring two postcard-size photos of it, one close-up and one from a distance.',
  },
];
