import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store';
import { selectConstants, selectPredicates, selectParsedConstants, selectParsedPredicates, updateCValue, updatePValue } from '../store/languageSlice';
import { InlineMath } from 'react-katex';
import { selectLanguage } from '../store/languageSlice';
import { Form, Row, Col, InputGroup, Card } from 'react-bootstrap';
import Err from './Err';
import { useWorkbookLanguageContext } from '../logicContext';

interface LanguageProps {
  viewOnlyMode?: boolean;
}

const Language: React.FC<LanguageProps> = ({ viewOnlyMode = false }) => {
  const { hasContext } = useWorkbookLanguageContext();
  const constants = useSelector(selectConstants);
  const predicates = useSelector(selectPredicates);
  const parsedConstants = useSelector(selectParsedConstants);
  const parsedPredicates = useSelector(selectParsedPredicates);
  const dispatch = useDispatch<AppDispatch>();

  if (viewOnlyMode || hasContext) {
    const parsedConstantsHaveError = !!parsedConstants.error;
    const parsedPredicatesHaveError = !!parsedPredicates.error;

    return (
      <Card>
        <Card.Header>Language <InlineMath math="\mathcal{L}"/></Card.Header>
        <Card.Body>
          <Row>
            <Col>
              <Form.Group className='mb-3'>
                <Form.Label>Individual constants</Form.Label>
                <div className="view-only-text">
                  <InlineMath math="\mathcal{C}_\mathcal{L} = \{" />
                  {constants || ''}
                  <InlineMath math="\}" />
                  {parsedConstantsHaveError && (
                    <div className="text-danger small">
                      <Err inputString={constants} errors={parsedConstants.error ? [parsedConstants.error] : []} />
                    </div>
                  )}
                </div>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col>
              <Form.Group className='mb-3'>
                <Form.Label>Predicate symbols</Form.Label>
                <div className="view-only-text">
                  <InlineMath math="\mathcal{P}_\mathcal{L} = \{" />
                  {predicates || ''}
                  <InlineMath math="\}" />
                  {parsedPredicatesHaveError && (
                    <div className="text-danger small">
                      <Err inputString={predicates} errors={parsedPredicates.error ? [parsedPredicates.error] : []} />
                    </div>
                  )}
                </div>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Header>Language <InlineMath math="\mathcal{L}"/></Card.Header>
      <Card.Body>
        <Row>
          <Col>
            <Form.Group controlId="constantsInput" className='mb-3'>
              <Form.Label>
                Individual constants
              </Form.Label>
              <InputGroup hasValidation>
                <InputGroup.Text>
                  <InlineMath math="\mathcal{C}_\mathcal{L} = \{" />
                </InputGroup.Text>
                  <Form.Control
                    type="text"
                    value={constants}
                    onChange={(e) => dispatch(updateCValue(e.target.value))}
                    className="input-field"
                    isInvalid={!!parsedConstants.error}
                    disabled={hasContext}
                  />
                <InputGroup.Text>
                  <InlineMath math="\}" />
                </InputGroup.Text>
                <Form.Control.Feedback type="invalid">
                  <Err inputString={constants} errors={parsedConstants.error ? [parsedConstants.error] : []} />
                </Form.Control.Feedback>
              </InputGroup>
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Group controlId="predicatesInput" className='mb-3'>
              <Form.Label>
                Predicate symbols
              </Form.Label>
              <InputGroup hasValidation>
                <InputGroup.Text>
                  <InlineMath math="\mathcal{P}_\mathcal{L} = \{" />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  value={predicates}
                  onChange={(e) => dispatch(updatePValue(e.target.value))}
                  className="input-field"
                  isInvalid={!!parsedPredicates.error}
                  disabled={hasContext}
                />
                <InputGroup.Text>
                  <InlineMath math="\}" />
                </InputGroup.Text>
                <Form.Control.Feedback type="invalid">
                  <Err inputString={predicates} errors={parsedPredicates.error ? [parsedPredicates.error] : []} />
                </Form.Control.Feedback>
              </InputGroup>
            </Form.Group>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default Language;