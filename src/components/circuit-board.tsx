// An illustrative board rendered in an isometric projection.
type Point = [number, number];
const project = ([x, y]: Point, z = 0): Point => [242 + .86 * x - .82 * y, 45 + .42 * x + .46 * y - z];
const points = (p: Point[], z = 0) => p.map(v => project(v, z).join(",")).join(" ");
const rect = (x: number, y: number, w: number, h: number): Point[] => [[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const line = (p: Point[], z = 0) => points(p,z);

function ComponentBlock({ x, y, w, h, height, color = "#303d3b" }: {
  x: number; y: number; w: number; h: number; height: number; color?: string;
}) {
  const a = project([x,y+h]), b = project([x+w,y+h]);
  const c = project([x+w,y]), d = project([x+w,y],height);
  const e = project([x+w,y+h],height), f = project([x,y+h],height);
  return <g>
    <polygon points={[a,b,e,f].map(v=>v.join(",")).join(" ")} fill="#25302e" />
    <polygon points={[b,c,d,e].map(v=>v.join(",")).join(" ")} fill="#1d2827" />
    <polygon points={points(rect(x,y,w,h),height)} fill={color} stroke="#52615a" strokeWidth=".8" />
  </g>;
}

export function CircuitBoard() {
  const traces = Array.from({length: 11}, (_,i) => {
    const x = 79 + i * 10;
    return [[x,75],[x,55-i*2],[x+12,43-i*2],[x+12,18]] as Point[];
  });
  const lower = Array.from({length: 10}, (_,i) => {
    const x = 84 + i*10;
    return [[x,133],[x,151+i*2],[x+14,165+i*2],[x+14,199]] as Point[];
  });
  const right = Array.from({length: 6}, (_,i) => {
    const y=82+i*9;
    return [[181,y],[208+i*3,y],[222+i*3,y+13],[281,y+13]] as Point[];
  });
  const pins = Array.from({length: 12}, (_,i) => 82+i*8);
  return <svg viewBox="0 0 560 400" role="img" aria-label="Isometric illustration of a teal circuit board with a central microchip" className="circuit-board-svg">
    <defs>
      <linearGradient id="board-face" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#42776b"/><stop offset="1" stopColor="#244e46"/></linearGradient>
      <radialGradient id="board-shadow"><stop stopColor="#193c34" stopOpacity=".23"/><stop offset="1" stopColor="#193c34" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="278" cy="305" rx="220" ry="53" fill="url(#board-shadow)" />
    <g className="board-drawing">
      <polygon points={points(rect(0,0,300,210),-7)} fill="#183c35" stroke="#183c35" strokeWidth="2"/>
      <polygon points={[project([0,210]),project([300,210]),project([300,210],-7),project([0,210],-7)].map(v=>v.join(",")).join(" ")} fill="#20483e"/>
      <polygon points={[project([300,0]),project([300,210]),project([300,210],-7),project([300,0],-7)].map(v=>v.join(",")).join(" ")} fill="#16372f"/>
      <polygon points={points(rect(0,0,300,210))} fill="url(#board-face)" stroke="#638d79" strokeWidth="1.5"/>
      <g fill="none" stroke="#b1b58a" strokeWidth="1.25" opacity=".64" strokeLinejoin="round">
        {[...traces,...lower,...right, [[15,35],[42,35],[55,48],[55,106],[70,121]] as Point[],
          [[20,175],[40,175],[58,157],[58,133],[72,119]] as Point[],
          [[190,142],[211,163],[242,163],[258,179],[286,179]] as Point[]].map((p,i)=><polyline key={i} points={line(p)}/>)}
      </g>
      {([[13,13],[287,13],[13,197],[287,197]] as Point[]).map(([x,y],i)=>{
        const [cx,cy]=project([x,y]);
        return <g key={i}><ellipse cx={cx} cy={cy} rx="7" ry="4.4" fill="#b5ad85"/><ellipse cx={cx} cy={cy} rx="3.7" ry="2.4" fill="#25463e"/></g>;
      })}
      {pins.map((x,i)=><g key={i} fill="#c1bd9e">
        <polygon points={points(rect(x,70,3.8,13),1)}/><polygon points={points(rect(x,127,3.8,13),1)}/>
      </g>)}
      {Array.from({length:6},(_,i)=><g key={i} fill="#b8b59a">
        <polygon points={points(rect(69,83+i*7,12,3.5),1)}/><polygon points={points(rect(176,83+i*7,13,3.5),1)}/>
      </g>)}
      <ComponentBlock x={80} y={80} w={98} h={50} height={8} color="#354340"/>
      <polygon points={points(rect(88,86,82,37),9)} fill="#475451" stroke="#67746c" strokeWidth=".7"/>
      <g opacity=".65" stroke="#a5aca0" strokeWidth="1.1">
        <polyline points={line([[103,99],[148,99]],10)}/><polyline points={line([[103,104],[137,104]],10)}/>
      </g>
      <ComponentBlock x={226} y={43} w={39} h={32} height={7} color="#354440"/>
      <ComponentBlock x={18} y={74} w={24} h={48} height={11} color="#a2a99a"/>
      <ComponentBlock x={220} y={145} w={25} h={18} height={4} color="#3b4743"/>
      {Array.from({length:5},(_,i)=><g key={i}>
        <ComponentBlock x={192+i*18} y={22} w={10} h={7} height={2} color="#929a86"/>
        <ComponentBlock x={24+i*11} y={149} w={6} h={12} height={2} color="#a6a38a"/>
      </g>)}
      <ComponentBlock x={251} y={164} w={32} h={22} height={5} color="#3d4943"/>
    </g>
  </svg>;
}
