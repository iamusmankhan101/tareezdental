const TOOTH = 'M24 11c-3-3-7-4-10-3-5 1.500-6.500 7-5 12 1 3.500 2 5 2.500 9 .6 5 1.500 11 4 11 3 0 2.500-10 8.500-10s5.500 10 8.500 10c2.500 0 3.400-6 4-11 .5-4 1.500-5.500 2.500-9 1.500-5 0-10.500-5-12-3-1-7 0-10 3z'
const ring = (x, y, r = 3) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
const PATHS = {
  tooth: TOOTH,
  mail: 'M6 12h36v25H6z|M6 13l18 14 18-14',
  phone: 'M15 6l6 10-4 5c2 5 5 8 10 10l5-4 10 6c0 6-4 9-8 9C20 41 7 28 6 14c0-4 3-8 9-8z',
  pin: `M24 43C14 32 10 26 10 19a14 14 0 0 1 28 0c0 7-4 13-14 24z|${ring(24, 19, 5)}`,
  clock: `${ring(24, 24, 18)}|M24 13v11l8 5`,
  truck: `M4 12h24v22H4z|M28 19h9l7 8v7H28z|${ring(14, 36, 4)}|${ring(35, 36, 4)}`,
  prescription: 'M11 5h19l8 8v30H11z|M30 5v8h8|M17 21h14|M17 28h14|M17 35h8',
  check: 'M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z|M17 24l5 5 10-10',
  support: 'M8 28v-5C8 4 40 4 40 23v5|M8 26h6v12h-3c-2 0-3-1-3-3z|M40 26h-6v12h3c2 0 3-1 3-3z|M37 38c0 4-4 5-10 5',
  trace: `${ring(11, 11, 5)}|${ring(37, 24, 5)}|${ring(11, 37, 5)}|M16 11h9c5 0 7 3 8 9|M16 37h9c5 0 7-3 8-9`,
}

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 48 48" aria-hidden="true">
      {PATHS[name].split('|').map(d => <path key={d} d={d} />)}
    </svg>
  )
}
