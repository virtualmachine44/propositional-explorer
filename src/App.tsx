import { useSelector } from 'react-redux';
import Language from './components/Language';
import Formulas from './components/Formulas';
import { Tabs } from './components/Tabs';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'katex/dist/katex.min.css';
import { Row, Col } from 'react-bootstrap';


interface AppProps {
  viewOnlyMode?: boolean;
}

function App({ viewOnlyMode }: AppProps) {
  const state = useSelector((state: any) => state);
  console.log('App received state:', state);

  return (
    <div className={viewOnlyMode ? 'view-mode' : ''}>
      <div className="p-3">
          <Row className="mb-3">
            <Col lg={6} className="mb-3 mb-lg-0">
              <Language viewOnlyMode={viewOnlyMode}/>
            </Col>
            <Col lg={6}>
              <Formulas viewOnlyMode={viewOnlyMode}/>
            </Col>
          </Row>
          <div>
            <Tabs viewOnlyMode={viewOnlyMode}/>
          </div>
      </div>
    </div>
  );
};

export default App;