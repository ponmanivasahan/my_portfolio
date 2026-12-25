import React from 'react';
import { FloatingWhatsAppButton, type FloatingWhatsAppButtonProps } from './FloatingWhatsAppButton';

export const FloatingWhatsApp: React.FC<FloatingWhatsAppButtonProps> = (props) => {
  return <FloatingWhatsAppButton {...props} />;
};

export { FloatingWhatsAppButton };
export type { FloatingWhatsAppButtonProps };
