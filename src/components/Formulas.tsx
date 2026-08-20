import React, { useMemo, useState, useCallback} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { addFormulaField, removeFormulaField, updateFormulaValue, updateDropdownValue, addFormulaFromContext } from '../store/formulasSlice';
import FormulaField from './FormulaField';
import { Button, Row, Col, Card, DropdownButton, Dropdown } from 'react-bootstrap';
import { useWorkbookFormulasContext } from '../logicContext';
import { InlineMath } from 'react-katex';

interface FormulasProps {
  viewOnlyMode?: boolean;
}

const Formulas: React.FC<FormulasProps> = ({ viewOnlyMode = false }) => {
  const formulas = useSelector((state: RootState) => state.formulas.formulas);
  const dispatch = useDispatch<AppDispatch>();
  
  const { hasContext, namedFormulas, axioms } = useWorkbookFormulasContext();
  const [showDropdown, setShowDropdown] = useState(false);

  const contextFormulas = useMemo(() => {
    return [...namedFormulas, ...axioms];
  }, [namedFormulas, axioms]);

  const existingFormulaNames = useMemo(() => {
    return new Set(formulas.map(f => f.name).filter(Boolean));
  }, [formulas]);

  const allFormulasAdded = useMemo(() => {
    if (contextFormulas.length === 0) return true;
    return contextFormulas.every(f => existingFormulaNames.has(f.name));
  }, [contextFormulas, existingFormulaNames]);

  const handleToggleFormula = useCallback((name: string, value: string) => {
    const existingIndex = formulas.findIndex(f => f.name === name);
    
    if (existingIndex !== -1) {
      dispatch(removeFormulaField(existingIndex));
    } else {
      dispatch(addFormulaFromContext({ name, value }));
    }
  }, [formulas, dispatch]);

  const handleAddAllFormulas = useCallback(() => {

    const toAdd = contextFormulas.filter(f => !existingFormulaNames.has(f.name));
    
    toAdd.forEach(({ name, formula }) => {
      dispatch(addFormulaFromContext({ name, value: formula }));
    });
  }, [contextFormulas, existingFormulaNames, dispatch]);

  const handleInputChange = useCallback((index: number) => 
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(updateFormulaValue({ index, value: e.target.value }));
    }, [dispatch]
  );

  const handleDropdownChange = useCallback((index: number) => 
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      dispatch(updateDropdownValue({ index, value: e.target.value }));
    }, [dispatch]
  );

  const handleRemove = useCallback((index: number) => () => {
    dispatch(removeFormulaField(index));
  }, [dispatch]);

  const namedFormulaItems = useMemo(() => {
    return namedFormulas.map(({ name, formula }) => {
      const isAdded = existingFormulaNames.has(name);
      return (
        <Dropdown.Item
          key={name}
          as={Button}
          size="sm"
          onClick={() => handleToggleFormula(name, formula)}
          className={isAdded ? 'text-secondary' : ''}
        >
          {<InlineMath math={`${name}`} />}
        </Dropdown.Item>
      );
    });
  }, [namedFormulas, existingFormulaNames, handleToggleFormula]);

  const axiomItems = useMemo(() => {
    return axioms.map(({ name, formula }) => {
      const isAdded = existingFormulaNames.has(name);
      return (
        <Dropdown.Item
          key={name}
          as={Button}
          size="sm"
          onClick={() => handleToggleFormula(name, formula)}
          className={isAdded ? 'text-secondary' : ''}
        >
          {<InlineMath math={`${name}`} />}
        </Dropdown.Item>
      );
    });
  }, [axioms, existingFormulaNames, handleToggleFormula]);

 
  const dropdownContent = useMemo(() => {
    if (!hasContext || contextFormulas.length === 0) return null;

    return (
      <DropdownButton
        title="+ Add from context"
        variant="success"
        autoClose="outside"
        show={showDropdown}
        onToggle={(isOpen) => setShowDropdown(isOpen)}
        disabled={contextFormulas.length === 0}
      >
        <Dropdown.Item
          as={Button}
          onClick={handleAddAllFormulas}
          disabled={allFormulasAdded}
        >
          Add all
        </Dropdown.Item>

        {axioms.length > 0 && (
          <>
            <Dropdown.Divider />
            <Dropdown.ItemText className="text-secondary">
              Axioms
            </Dropdown.ItemText>
            {axiomItems}
          </>
        )}

        {namedFormulas.length > 0 && (
          <>
            <Dropdown.Divider />
            <Dropdown.ItemText className="text-secondary">
              Named Formulas
            </Dropdown.ItemText>
            {namedFormulaItems}
          </>
        )}
      </DropdownButton>
    );
  }, [
    hasContext,
    contextFormulas.length,
    showDropdown,
    handleAddAllFormulas,
    allFormulasAdded,
    namedFormulas.length,
    namedFormulaItems,
    axioms.length,
    axiomItems
  ]);

  const formulaFields = useMemo(() => {
    return formulas.map((formula, index) => (
      <FormulaField
        key={index}
        formula={formula}
        index={index}
        onInputChange={handleInputChange(index)}
        onDropdownChange={handleDropdownChange(index)}
        onRemove={handleRemove(index)}
        viewOnlyMode={viewOnlyMode}
      />
    ));
  }, [formulas, viewOnlyMode, handleInputChange, handleDropdownChange, handleRemove]);

  return (
    <Card>
      <Card.Header>Formulas</Card.Header>
      <Card.Body>
        {formulaFields}
        
        <Row>
          <Col className="d-flex gap-3">
            {!viewOnlyMode && dropdownContent}
            {!viewOnlyMode && (
              <Button
                variant="success"
                onClick={() => dispatch(addFormulaField())}
              >
                + Add
              </Button>
            )}
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default Formulas;