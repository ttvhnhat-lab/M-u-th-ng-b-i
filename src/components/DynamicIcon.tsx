/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number | string;
  color?: string;
}

export function DynamicIcon({ name, className = '', size = 20, color }: DynamicIconProps) {
  const IconComponent = (Icons as any)[name];
  
  if (!IconComponent) {
    // Fallback icon when the specified name is invalid or missing
    return <Icons.HelpCircle className={className} size={size} color={color} />;
  }
  
  return <IconComponent className={className} size={size} color={color} />;
}
