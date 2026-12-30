import { COMPETITIONS } from '../constants';
import ExpandableItem from './ExpandableItem';
import Section from './Section';

const Competitions = () => (
  <Section id="competitions" title="Competitions">
    {COMPETITIONS.map((item) => (
      <ExpandableItem
        key={item.name}
        title={item.name}
        role={item.host ? `${item.role}, ${item.host}` : item.role}
        period={item.period}
        note={`${item.headline} ${item.headlineNote}`}
      >
        <p className="body">{item.challenge}</p>
        <ul className="bullets body mt-3">
          {item.approach.map((step) => <li key={step}>{step}</li>)}
          {item.result && <li>{item.result}</li>}
        </ul>
        {item.figures && (
          <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
            {item.figures.map((figure) => (
              <div key={figure.label} className="flex flex-col-reverse">
                <dt className="muted text-sm">{figure.label}</dt>
                <dd className="text-2xl font-extrabold">{figure.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </ExpandableItem>
    ))}
  </Section>
);

export default Competitions;
