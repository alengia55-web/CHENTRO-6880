import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Suite1 from "./pages/suite1";
import Suite2 from "./pages/suite2";
import Suite3 from "./pages/suite3";
import Suite4 from "./pages/suite4";
import Suite5 from "./pages/suite5";
import Suite6 from "./pages/suite6";
import { Provider } from "./components/provider";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/suite/mountain-view" component={Suite1} />
        <Route path="/suite/panoramic" component={Suite2} />
        <Route path="/suite/with-balcony" component={Suite3} />
        <Route path="/suite/deluxe" component={Suite4} />
        <Route path="/suite/superior" component={Suite5} />
        <Route path="/suite/classic" component={Suite6} />
      </Switch>
    </Provider>
  );
}

export default App;
