import { defineComponent, shallowRef } from 'vue';
import { SurfaceProvider, SurfaceComponent, MiniviewComponent, ControlsComponent } from "@visuallyjs/browser-ui-vue";
import renderOptions from './render-options';
import createViewOptions from './view-options';
import OrgchartInspector from "./InspectorComponent.jsx";
const App = defineComponent({
  name: "App",
  inheritAttrs: false,
  props: ["url"],
  setup(props) {
    const canvas = shallowRef(null);

    // set a person to be the current selection. We also zoom to focus on that individual.s
    return () => {
      function selectPerson(obj) {
        const diagram = canvas.value?.surface;
        if (!diagram) return;
        diagram.model.setSelection(obj);
        diagram.centerOnAndZoom(obj, 0.15);
      }
      const viewOptions = createViewOptions(selectPerson);
      return <div class="vjs-orgchart">
      <SurfaceProvider>{() => <>
          <div class="vjs-orgchart-canvas">
              <SurfaceComponent ref={canvas} options={{
                ...renderOptions,
                vertices: {
                  ...renderOptions.vertices,
                  ...viewOptions
                }
              }} url={props.url}>{() => <>
                  <MiniviewComponent />
                  <ControlsComponent clear={false} undoRedo={false} />
              </>}</SurfaceComponent>
          </div>
          <div class="vjs-orgchart-rhs">
              <OrgchartInspector onSelect={selectPerson} />
          </div>
      </>}</SurfaceProvider>
  </div>;
    };
  }
});
export default App;
