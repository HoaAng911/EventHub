import React from 'react';

import AppIcon from '../../../components/common/AppIcon';

// Legacy AuthIcon component.
// The auth icon paths were merged into the shared AppIcon set (see src/components/common/AppIcon.jsx),
// so this wrapper keeps existing consumers working while reusing the single icon source.
const TYPE_MAP = {
  arrow: 'arrowRight',
};

export default function AuthIcon({ type, color = '#5669FF', size = 20, filled = false }) {
  return <AppIcon type={TYPE_MAP[type] || type} color={color} size={size} filled={filled} />;
}
