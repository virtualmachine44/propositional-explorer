import React, {useEffect, useRef} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { selectAtomsFiltered } from '../store/formulasSlice';
import { selectValuation, updateValuation, recollectAtomsInValuation } from '../store/valuationSlice';
import { Table, Form } from 'react-bootstrap';
import { InlineMath } from 'react-katex';


const Valuation: React.FC = () => {
  const dispatch = useDispatch();
  const atoms = useSelector((state: RootState) => selectAtomsFiltered(state));
  const valuation = useSelector((state: RootState) => selectValuation(state));

  const handleChange = (atom: string, value: string) => {
    const atomTruthValue = value === '1' ? true : value === '0' ? false : null;
    dispatch(updateValuation({ atom: atom, value: atomTruthValue }));
  };

  useEffect(() => {
    const atomStrings = atoms.map(atom => atom.toString());
    const currentKeys = Object.keys(valuation);
    const atomsChanged = 
      atomStrings.length !== currentKeys.length ||
      atomStrings.some(key => !currentKeys.includes(key)) ||
      currentKeys.some(key => !atomStrings.includes(key));
    
    if (atomsChanged) {
      dispatch(recollectAtomsInValuation(atomStrings));
    }
  }, [atoms, valuation, dispatch]);

  if (atoms.length === 0) {
    return (
      <div>
        <h2 className="h5 mb-1">Valuation <InlineMath math="v" /></h2>
        <div className="text-muted">
          <p>To set up the Valuation <InlineMath math="v" />, fill in the Language and the Formulas sections first.</p>
        </div>
      </div>
    )
  }

   return (
    <div>
      <h2 className="h5">Valuation <InlineMath math="v" /></h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Atoms</th>
            <th>Valuation</th>
          </tr>
        </thead>
        <tbody>
          {atoms.map((atom, index) => (
            <tr key={index}>
              <td>
              {atom.toString()}
              </td>
              <td>
                <Form.Select
                  value={valuation[atom.toString()] === true ? 1 : valuation[atom.toString()] === false ? 0 : "0/1"} //undefined .optional() not cute
                  onChange={(e) => handleChange(atom.toString(), e.target.value)}
                >
                  <option value={"0/1"}>?</option>
                  <option value={0}>f</option>
                  <option value={1}>t</option>
                </Form.Select>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Valuation;