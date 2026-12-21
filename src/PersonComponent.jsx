import { defineComponent } from 'vue';
import { useZoom } from "@visuallyjs/browser-ui-vue";
import officeLocations from "./office-locations";
const PersonComponent = defineComponent({
  name: "PersonComponent",
  inheritAttrs: false,
  props: ["ctx"],
  setup(props) {
    const {
      obj,
      ui,
      model
    } = props.ctx;
    const zoom = useZoom();
    return () => {
      function getImage() {
        return `/avatars/${obj.data.img}`;
      }
      const locationData = officeLocations.find(loc => loc.name === obj.data.location);
      const timezone = locationData ? locationData.timezone : "";
      const isOnline = obj.data.online;
      return <>
            <img src={getImage()} alt={obj.data.name} />
        <div>
            <strong>{obj.data.name}</strong>
            <span class="vjs-node-title">{obj.data.title}</span>
            {zoom.value > 1 && <>
                <div class="vjs-node-status-container">
                    <span class={`vjs-node-status ${isOnline ? 'vjs-node-status-online' : 'vjs-node-status-offline'}`}></span>
                    <span class="vjs-node-status-text">{isOnline ? 'Online' : 'Offline'}</span>
                </div>
                <a href={`mailto:${obj.data.email}`} class="vjs-node-email">{obj.data.email}</a>
                <span class="vjs-node-location">{obj.data.location} {timezone && <span class="vjs-node-timezone">({timezone.match(/\((UTC[+-]\d+)\)/)?.[1] || timezone})</span>}</span>
            </>}
        </div>
    </>;
    };
  }
});
export default PersonComponent;
