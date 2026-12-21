import { defineComponent, shallowRef, triggerRef } from 'vue';
import officeLocations from "./office-locations";
import { InspectorComponent } from "@visuallyjs/browser-ui-vue";

/**
 * Inspector for person cards. Shows the person's details, manager and reports, if any. Clicking on a name brings that
 * person into focus in the canvas.
 */
const OrgchartInspector = defineComponent({
  name: "OrgchartInspector",
  inheritAttrs: false,
  props: ["onSelect"],
  setup(props) {
    function getImage(person) {
      return `/avatars/${person.data.img}`;
    }
    function renderPersonLink(person) {
      return <a class="vjs-orgchart-inspector-person" href="#" data-id={person.data.id} onClick={() => props.onSelect(person)} key={person.data.id}>
                <img src={getImage(person)} alt={person.data.name} />
                <div>
                    {person.data.name}
                    <span>{person.data.title}</span>
                </div>
                </a>;
    }
    const selection = shallowRef(null);
    return () => <InspectorComponent onUpdate:modelValue={node => {
      selection.value = node;
      triggerRef(selection);
    }}>
      {() => {
        const current = selection.value;
        if (!current) return null;
        const manager = current.getTargetEdges()[0]?.source;
        const reports = current.getSourceEdges().map(edge => edge.target);
        return <div class="vjs-orgchart-inspector">

                <h1>{current.data.name}</h1>
                <h2>{current.data.title}</h2>

                <div class="vjs-orgchart-inspector-details">
                    <div class="vjs-node-status-container">
                        <span class={`vjs-node-status ${current.data.online ? 'vjs-node-status-online' : 'vjs-node-status-offline'}`}></span>
                        <span class="vjs-node-status-text">{current.data.online ? 'Online' : 'Offline'}</span>
                    </div>
                    <a href={`mailto:${current.data.email}`} class="vjs-node-email">{current.data.email}</a>
                    <span class="vjs-node-location">
                        {current.data.location}
                        {(() => {
                const locationData = officeLocations.find(loc => loc.name === current.data.location);
                const timezone = locationData ? locationData.timezone : "";
                return timezone && <span class="vjs-node-timezone"> ({timezone.match(/\((UTC[+-]\d+)\)/)?.[1] || timezone})</span>;
              })()}
                    </span>
                </div>

                {manager != null && <>
                    <h5>Reports to:</h5>
                    {renderPersonLink(manager)}
                </>}

                {reports.length > 0 && <>
                    <br />
                    <h5>Reports:</h5>
                    {reports.map(r => renderPersonLink(r))}
                </>}

            </div>;
      }}
    </InspectorComponent>;
  }
});
export default OrgchartInspector;
