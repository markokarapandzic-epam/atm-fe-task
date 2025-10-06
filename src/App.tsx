import React from 'react';
import ATM from './page/ATM';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ATM />
        <Toaster position="top-right" />
      </PersistGate>
    </Provider>
  );
};

export default App;