import { IconType } from 'react-icons';
import Link from 'next/link';
import GlowContainer from '@/components/containers/GlowContainer';
import { STYLE_SURFACE } from '@/utils/styles/GlobalStyles';

// Styles
const STYLE_SHAPE_CONTAINER = `
    ${STYLE_SURFACE}
    flex items-center justify-center
    p-8
    rounded-2xl
    h-full
`;

interface OverviewCardProps {
  icon: IconType;
  title: string;
  description: string;
  path: string;
}

const OverviewCard = ({ icon: Icon, title, description, path } : OverviewCardProps) => {
  return (
    <Link href={path} className="h-full">
      <GlowContainer className={STYLE_SHAPE_CONTAINER}>
        <div className="flex flex-col items-center text-center">
          <div className="text-tertiary mb-4">
            <Icon size={48} />
          </div>
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-tertiary">{description}</p>
        </div>
      </GlowContainer>
    </Link>
  );
};

export default OverviewCard;
