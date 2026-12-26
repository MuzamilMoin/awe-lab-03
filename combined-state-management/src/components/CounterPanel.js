import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Card from './Card';
import { useUser } from '../context/UserContext';
import { increment, decrement } from '../redux/actions';

// Uses both states: the count from Redux and the user from Context.
function CounterPanel() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();
  const { user } = useUser();

  return (
    <Card title="Counter (Redux)">
      <p>{user}'s count: <strong className="count">{count}</strong></p>
      <button className="inc" onClick={() => dispatch(increment())}>Increment</button>{' '}
      <button className="dec" onClick={() => dispatch(decrement())}>Decrement</button>
    </Card>
  );
}

export default CounterPanel;
