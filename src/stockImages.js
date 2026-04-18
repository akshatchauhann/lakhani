const us = (id, params = 'auto=format&fit=crop&w=1600&q=82') =>
  `https://images.unsplash.com/photo-${id}?${params}`

const px = (id, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=${w}`

export const shoes = {
  hero: us('1556906781-9a412961c28c', 'auto=format&fit=crop&w=2400&q=88'),
  promo1: us('1543163521-1bf539c55dd2'),
  promo2: us('1533867617858-e7b97e060509'),
  promo3: px(3780681),
  promo4: us('1460353581641-37baddab0fa2'),
  col1: us('1608231387042-66d1773070a5'),
  col2: px(1464625),
  col3: us('1560769629-975ec94e6a86'),
  col4: px(2529148),
  col5: px(267301),
  col6: us('1525966222134-fcfa99b8ae77'),
  p1: us('1608231387042-66d1773070a5'),
  p2: us('1549298916-b41d501d3772'),
  p3: us('1595950653106-6c9ebd614d3a'),
  p4: us('1584735175315-9d5df23860e6'),
  p5: us('1542291026-7eec264c27ff'),
  p6: us('1556906781-9a412961c28c'),
  p7: px(912050),
  p8: us('1460353581641-37baddab0fa2'),
  story: px(4940756, 1800),
}

/** Mood imagery for admin / dashboard pitch sections (work, analytics, teamwork). */
export const dashboardMood = {
  analytics: us('1460925895917-afdab827c52f', 'auto=format&fit=crop&w=1400&q=80'),
  office: us('1497366216548-37526070297c', 'auto=format&fit=crop&w=1400&q=80'),
  laptop: us('1498050108023-c5249f4df085', 'auto=format&fit=crop&w=1400&q=80'),
  team: us('1522071820081-009f0129c71c', 'auto=format&fit=crop&w=1400&q=80'),
  charts: us('1551288049-bebda4e38f71', 'auto=format&fit=crop&w=1400&q=80'),
  planning: us('1504384308090-c54be3855836', 'auto=format&fit=crop&w=1400&q=80'),
  focus: us('1517245386807-bb43f82c33c4', 'auto=format&fit=crop&w=1400&q=80'),
  success: us('1523240795612-9a1b6d2470b6', 'auto=format&fit=crop&w=1400&q=80'),
}
