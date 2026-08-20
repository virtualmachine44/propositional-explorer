import React from 'react';
import { Tab, Tabs as BootstrapTabs, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { selectActiveTab, setActiveTab } from '../store/tabsSlice';
import { OneValuation } from './OneValuation';
import { AllValuations } from './AllValuations';
import { TabType } from '../store/tabsSlice';

interface TabsProps {
  viewOnlyMode?: boolean;
}

export const Tabs: React.FC<TabsProps> = ({viewOnlyMode = false}) => {
  const dispatch = useDispatch();
  const activeTab = useSelector(selectActiveTab);

  const handleSelect = (key: string | null) => {
    if (key === TabType.oneVal || key === TabType.allVal) {
      dispatch(setActiveTab(key));
    }
  };

  return (
  <Card>
    <Card.Header className="p-0 ps-2">
      <BootstrapTabs
        activeKey={activeTab}
        onSelect={handleSelect}
        className="mb-0"
      >
        <Tab eventKey={TabType.oneVal} title="One Valuation" />
        <Tab eventKey={TabType.allVal} title="All Valuations" />
      </BootstrapTabs>
    </Card.Header>
    <Card.Body>
      {activeTab === TabType.oneVal && <OneValuation viewOnlyMode={viewOnlyMode} />}
      {activeTab === TabType.allVal && <AllValuations viewOnlyMode={viewOnlyMode} />}
    </Card.Body>
  </Card>
  )
};