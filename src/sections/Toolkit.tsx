import { reef } from "../components/reef";
import { Swimmer } from "../components/Fish";
import { skillSections } from "../data/skills";

export default function Toolkit() {
  return (
    <div className="view tile water toolkit">
      <div className="shead">
        <img className="layer top" src={reef("water-back.svg")} alt="" />
        <h1 tabIndex={-1}>Toolkit</h1>
        <Swimmer
          src={reef("fish-teal.svg")}
          width={80}
          left="55%"
          duration={26}
          delay={-10}
          facingLeft
          className="toolkit-lane"
          laneStyle={{ zIndex: 4 }}
          swimmerStyle={{ top: 48 }}
        />
        <img className="coral coral-a hide-sm" src={reef("coral-a.svg")} alt="" />
        <img className="coral coral-b hide-sm" src={reef("coral-b.svg")} alt="" />
      </div>
      {skillSections.map((s) => (
        <div className="stratum" key={s.title}>
          <img className="strata wave" src={s.wave} alt="" />
          <div className="strata srow" style={{ background: s.color }}>
            <h2 className="stitle">{s.title}</h2>
            <ul>
              {s.items.map((it) => (
                <li className="pebble" key={it}>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
