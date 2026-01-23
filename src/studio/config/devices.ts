import { IPhone17ProFrame } from '../components/devices/IPhone17ProFrame';
import { IPhone17Frame } from '../components/devices/IPhone17Frame';
import { SamsungS25Frame } from '../components/devices/SamsungS25Frame';
import { PixelProFrame } from '../components/devices/PixelProFrame';
import { OnePlus15Frame } from '../components/devices/OnePlus15Frame';
import { VivoX200Frame } from '../components/devices/VivoX200Frame';

export interface DeviceDefinition {
  id: string;
  name: string;
  width: number;
  height: number;
  component: React.ComponentType<any>;
  aspectRatio: number;
}

export const DEVICES: Record<string, DeviceDefinition> = {
  'iphone-17-pro': {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    width: 445,
    height: 904,
    aspectRatio: 417 / 876,
    component: IPhone17ProFrame,
  },
  'iphone-17': {
    id: 'iphone-17',
    name: 'iPhone 17',
    width: 445,
    height: 904,
    aspectRatio: 417 / 876,
    component: IPhone17Frame,
  },
  'samsung-s25': {
    id: 'samsung-s25',
    name: 'Samsung S25',
    width: 445,
    height: 904,
    aspectRatio: 9 / 19.5, // Approx S25 ratio
    component: SamsungS25Frame,
  },
  'pixel-pro': {
    id: 'pixel-pro',
    name: 'Pixel Pro',
    width: 445,
    height: 904,
    aspectRatio: 9 / 20, 
    component: PixelProFrame,
  },
  'oneplus-15': {
    id: 'oneplus-15',
    name: 'OnePlus 15',
    width: 445,
    height: 904,
    aspectRatio: 9 / 20.1,
    component: OnePlus15Frame,
  },
  'vivo-x200': {
    id: 'vivo-x200',
    name: 'Vivo X200',
    width: 445,
    height: 904,
    aspectRatio: 9 / 20,
    component: VivoX200Frame,
  },
};

export const DEFAULT_DEVICE_ID = 'iphone-17-pro';
