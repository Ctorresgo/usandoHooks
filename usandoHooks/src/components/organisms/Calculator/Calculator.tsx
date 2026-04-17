import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { Display } from '../../atoms';
import { ButtonRow } from '../../molecules';
import { styles } from './Calculator.styles';

export const Calculator = () => {
  const [input, setInput]           = useState('');
  const [expression, setExpression] = useState('');
  const [result, setResult]         = useState('0');

  // useEffect para actualizar el resultado en tiempo real
  useEffect(() => {
    if (input === '') {
      setResult('0');
      return;
    }
    try {
      const evaluated = eval(input);
      if (!isNaN(evaluated)) {
        setResult(String(evaluated));
      }
    } catch {
      // expresión incompleta, no hacemos nada
    }
  }, [input]);

  const handleNumber = (num: string) => {
    setInput(prev => prev + num);
    setExpression(prev => prev + num);
  };

  const handleOperator = (op: string) => {
    setInput(prev => prev + op);
    setExpression(prev => prev + ' ' + op + ' ');
  };

  const handleEquals = () => {
    try {
      const evaluated = eval(input);
      setResult(String(evaluated));
      setExpression(expression + ' =');
      setInput(String(evaluated));
    } catch {
      setResult('Error');
    }
  };

  const handleClear = () => {
    setInput('');
    setExpression('');
    setResult('0');
  };

  const handleDelete = () => {
    setInput(prev => prev.slice(0, -1));
    setExpression(prev => prev.slice(0, -1));
  };

  const handleDecimal = () => {
    const parts = input.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    if (!lastPart.includes('.')) {
      setInput(prev => prev + '.');
      setExpression(prev => prev + '.');
    }
  };

  return (
    <View style={styles.container}>
      <Display expression={expression} result={result} />

      <ButtonRow buttons={[
        { label: 'C',  variant: 'action',   onPress: handleClear },
        { label: '⌫',  variant: 'action',   onPress: handleDelete },
        { label: '%',  variant: 'operator', onPress: () => handleOperator('%') },
        { label: '÷',  variant: 'operator', onPress: () => handleOperator('/') },
      ]} />

      <ButtonRow buttons={[
        { label: '7', variant: 'number', onPress: () => handleNumber('7') },
        { label: '8', variant: 'number', onPress: () => handleNumber('8') },
        { label: '9', variant: 'number', onPress: () => handleNumber('9') },
        { label: '×', variant: 'operator', onPress: () => handleOperator('*') },
      ]} />

      <ButtonRow buttons={[
        { label: '4', variant: 'number', onPress: () => handleNumber('4') },
        { label: '5', variant: 'number', onPress: () => handleNumber('5') },
        { label: '6', variant: 'number', onPress: () => handleNumber('6') },
        { label: '-', variant: 'operator', onPress: () => handleOperator('-') },
      ]} />

      <ButtonRow buttons={[
        { label: '1', variant: 'number', onPress: () => handleNumber('1') },
        { label: '2', variant: 'number', onPress: () => handleNumber('2') },
        { label: '3', variant: 'number', onPress: () => handleNumber('3') },
        { label: '+', variant: 'operator', onPress: () => handleOperator('+') },
      ]} />

      <ButtonRow buttons={[
        { label: '00', variant: 'number',   onPress: () => handleNumber('00') },
        { label: '0',  variant: 'number',   onPress: () => handleNumber('0') },
        { label: '.',  variant: 'number',   onPress: handleDecimal },
        { label: '=',  variant: 'equals',   onPress: handleEquals },
      ]} />
    </View>
  );
};