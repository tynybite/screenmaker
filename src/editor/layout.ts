import { LayoutType } from './types';

// Defines how the generator should arrange elements
export interface LayoutConfig {
  container: {
    display: 'flex';
    flexDirection: 'column' | 'row' | 'row-reverse' | 'column-reverse';
    justifyContent: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
    alignItems: 'center' | 'flex-start' | 'flex-end';
    padding: string; // e.g. "40px"
    gap: string;
  };
  textArea: {
    order: number; // Flex order
    width: string; // e.g. "100%", "50%"
    textAlign: 'left' | 'center' | 'right';
    padding: string;
    marginBottom?: string;
  };
  deviceArea: {
    order: number;
    width: string; // e.g. "80%", "50%"
    transform?: string; // e.g. "translateY(20px)"
  };
}

export const resolveLayout = (layout: LayoutType): LayoutConfig => {
  switch (layout) {
    case 'TOP_TEXT':
      return {
        container: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: '40px 20px 0 20px',
          gap: '20px',
        },
        textArea: {
          order: 1,
          width: '100%',
          textAlign: 'center',
          padding: '0 10px',
        },
        deviceArea: {
          order: 2,
          width: '80%', // Scale frame relative to container
          transform: 'translateY(10px)', // Slight push down
        },
      };

    case 'BOTTOM_TEXT':
        return {
          container: {
            display: 'flex',
            flexDirection: 'column-reverse', // Text at bottom
            justifyContent: 'flex-start', 
            alignItems: 'center',
            padding: '0 20px 40px 20px', // Top 0, Bottom 40
            gap: '20px',
          },
          textArea: {
            order: 1, // Actually bottom because of row-reverse? No, column-reverse. 
            // In column-reverse, starts from bottom. 
            // order 1 is visual bottom.
            width: '100%',
            textAlign: 'center',
            padding: '0 10px',
            marginBottom: '0', 
          },
          deviceArea: {
            order: 2, // Visual top
            width: '80%',
            transform: 'translateY(-10px)',
          },
        };

    case 'LEFT_TEXT':
        return {
            container: {
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '40px',
                gap: '20px',
            },
            textArea: {
                order: 1,
                width: '40%',
                textAlign: 'left',
                padding: '0',
            },
            deviceArea: {
                order: 2,
                width: '50%',
                transform: 'translateY(0)',
            }
        };

    case 'NO_TEXT':
    default:
      return {
        container: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px',
          gap: '0',
        },
        textArea: {
          order: 0,
          width: '0',
          textAlign: 'center',
          padding: '0',
        },
        deviceArea: {
          order: 1,
          width: '90%',
          transform: 'translateY(0)',
        },
      };
  }
};
