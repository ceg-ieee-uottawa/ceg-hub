// The BASc in Computer Engineering, read off the faculty's sequence drawing.
//
// This is the drawing rebuilt as a list, which is what lets the page colour it
// for the dark theme, translate it and make every course clickable. The
// sequence changes about once in a degree, so keeping it current is a minute's
// work: edit a line here.
//
// `needs` holds the courses a box has an arrow from. Click a course on the page
// and its chain lights up in both directions.

export type Stream = 'ceg' | 'elg' | 'computing' | 'math' | 'other'

export type Term = 'y1f' | 'y1w' | 'y2f' | 'y2w' | 'y3f' | 'y3w' | 'y4f' | 'y4w'

export type Course = {
  code: string
  title: string
  term: Term
  stream: Stream
  needs?: string[]
}

// the eight columns, in order, with the credit load the faculty prints.
// the term reads its name out of the content files, so it translates.
export const terms: { id: Term; year: string; term: 'fall' | 'winter'; credits: string }[] = [
  { id: 'y1f', year: '1', term: 'fall', credits: '15' },
  { id: 'y1w', year: '1', term: 'winter', credits: '15' },
  { id: 'y2f', year: '2', term: 'fall', credits: '18' },
  { id: 'y2w', year: '2', term: 'winter', credits: '18' },
  { id: 'y3f', year: '3', term: 'fall', credits: '12 to 15' },
  { id: 'y3w', year: '3', term: 'winter', credits: '18 to 21' },
  { id: 'y4f', year: '4', term: 'fall', credits: '15' },
  { id: 'y4w', year: '4', term: 'winter', credits: '15' },
]

export const courses: Course[] = [
  // year one
  { code: 'GNG 1106', title: 'Fundamentals of Engineering Computation', term: 'y1f', stream: 'computing' },
  { code: 'MAT 1341', title: 'Introduction to Linear Algebra', term: 'y1f', stream: 'math' },
  { code: 'MAT 1320', title: 'Calculus I', term: 'y1f', stream: 'math' },
  { code: 'CHM 1311', title: 'Principles of Chemistry', term: 'y1f', stream: 'math' },
  { code: 'GNG 1105', title: 'Engineering Mechanics', term: 'y1f', stream: 'math' },

  { code: 'ITI 1121', title: 'Introduction to Computing II', term: 'y1w', stream: 'computing', needs: ['GNG 1106'] },
  { code: 'ITI 1100', title: 'Digital Systems I', term: 'y1w', stream: 'ceg' },
  { code: 'PHY 1124', title: 'Fundamentals of Physics for Engineers', term: 'y1w', stream: 'math' },
  { code: 'MAT 1348', title: 'Discrete Mathematics for Computing', term: 'y1w', stream: 'math' },
  { code: 'MAT 1322', title: 'Calculus II', term: 'y1w', stream: 'math', needs: ['MAT 1320'] },

  // year two
  { code: 'CSI 2110', title: 'Data Structures and Algorithms', term: 'y2f', stream: 'computing', needs: ['ITI 1121'] },
  { code: 'SEG 2105', title: 'Introduction to Software Engineering', term: 'y2f', stream: 'computing', needs: ['ITI 1121'] },
  { code: 'CEG 2136', title: 'Computer Architecture I', term: 'y2f', stream: 'ceg', needs: ['ITI 1100'] },
  { code: 'ELG 2138', title: 'Circuit Theory I', term: 'y2f', stream: 'elg', needs: ['MAT 1341', 'MAT 1322'] },
  { code: 'MAT 2322', title: 'Calculus III for Engineers', term: 'y2f', stream: 'math', needs: ['MAT 1341', 'MAT 1322'] },
  { code: 'ENG 1112', title: 'Technical Report Writing', term: 'y2f', stream: 'other' },

  { code: 'SEG 2106', title: 'Software Construction', term: 'y2w', stream: 'computing', needs: ['SEG 2105'] },
  { code: 'ELG 2136', title: 'Electronics I', term: 'y2w', stream: 'elg', needs: ['ELG 2138'] },
  { code: 'PHY 2323', title: 'Electricity and Magnetism', term: 'y2w', stream: 'math', needs: ['MAT 2322'] },
  { code: 'STA 2391', title: 'Probability and Statistics for Engineers', term: 'y2w', stream: 'math', needs: ['MAT 1322'] },
  { code: 'ELG 2911', title: 'Professional Practice in Information Technology and Engineering', term: 'y2w', stream: 'other' },
  { code: 'Complementary', title: 'Complementary elective', term: 'y2w', stream: 'other' },

  // year three
  { code: 'CEG 3136', title: 'Computer Architecture II', term: 'y3f', stream: 'ceg', needs: ['CEG 2136'] },
  { code: 'CEG 3155', title: 'Digital Systems II', term: 'y3f', stream: 'ceg', needs: ['CEG 2136'] },
  { code: 'ELG 3125', title: 'Signal and System Analysis', term: 'y3f', stream: 'elg', needs: ['ELG 2138'] },
  { code: 'GNG 2101', title: 'Introduction to Product Development and Management', term: 'y3f', stream: 'other', needs: ['ELG 2911'] },
  { code: 'HIS 2129', title: 'Technology, Society and Environment since 1800', term: 'y3f', stream: 'other' },
  { code: 'PHI 2394', title: 'Scientific Thought and Social Values', term: 'y3f', stream: 'other' },

  { code: 'CSI 3131', title: 'Operating Systems', term: 'y3w', stream: 'computing', needs: ['SEG 2106', 'CSI 2110'] },
  { code: 'CEG 3156', title: 'Computer Systems Design', term: 'y3w', stream: 'ceg', needs: ['CEG 3155'] },
  { code: 'CEG 3185', title: 'Introduction to Data Communications and Networking', term: 'y3w', stream: 'ceg', needs: ['STA 2391'] },
  { code: 'ELG 3155', title: 'Introduction to Control Systems', term: 'y3w', stream: 'elg', needs: ['ELG 3125'] },
  { code: 'MAT 2384', title: 'Ordinary Differential Equations and Numerical Methods', term: 'y3w', stream: 'math', needs: ['MAT 2322'] },

  // year four
  { code: 'CEG 4136', title: 'Computer Architecture III', term: 'y4f', stream: 'ceg', needs: ['CEG 3136'] },
  { code: 'CEG 4912', title: 'Computer Engineering Design Project I', term: 'y4f', stream: 'ceg', needs: ['CEG 3136', 'CEG 3156'] },
  { code: 'Science', title: 'Science elective', term: 'y4f', stream: 'other' },
  { code: 'Technical I', title: 'Technical elective', term: 'y4f', stream: 'other' },
  { code: 'Technical II', title: 'Technical elective', term: 'y4f', stream: 'other' },

  { code: 'CEG 4913', title: 'Computer Engineering Design Project II', term: 'y4w', stream: 'ceg', needs: ['CEG 4912'] },
  { code: 'CEG 4166', title: 'Real-Time Systems Design', term: 'y4w', stream: 'ceg', needs: ['CSI 3131'] },
  { code: 'Complementary II', title: 'Complementary elective', term: 'y4w', stream: 'other' },
  { code: 'Technical III', title: 'Technical elective', term: 'y4w', stream: 'other' },
  { code: 'Technical IV', title: 'Technical elective', term: 'y4w', stream: 'other' },
]

// everything a course needs, following the chain all the way back
export function ancestorsOf(code: string): Set<string> {
  const byCode = new Map(courses.map((c) => [c.code, c]))
  const out = new Set<string>()
  const walk = (at: string) => {
    for (const need of byCode.get(at)?.needs ?? []) {
      if (out.has(need)) continue
      out.add(need)
      walk(need)
    }
  }
  walk(code)
  return out
}

// everything that waits on a course, following the chain all the way forward
export function descendantsOf(code: string): Set<string> {
  const out = new Set<string>()
  const walk = (at: string) => {
    for (const c of courses) {
      if (!c.needs?.includes(at) || out.has(c.code)) continue
      out.add(c.code)
      walk(c.code)
    }
  }
  walk(code)
  return out
}
