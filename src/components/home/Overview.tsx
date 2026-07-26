import OverviewCard from './OverviewCard';
import { FaProjectDiagram, FaUser, FaEnvelope } from 'react-icons/fa';
import { STYLE_MAX_CONTENT_WIDTH } from '@/utils/styles/GlobalStyles';
import { AboutRoute, ContactRoute, ProjectsRoute } from '@/utils/metadata/Routes';

// Types
export interface OverviewData {
  title: string;
  content: string;
  cardDescriptions: {
    projects: string;
    about: string;
    contact: string;
  };
}

interface OverviewProps {
  data: OverviewData;
}

// Styles
const STYLE_GENERAL_CONTAINER = `${STYLE_MAX_CONTENT_WIDTH} container mx-auto px-4 text-center`;
const STYLE_SECTION = `min-h-screen w-full flex items-center justify-center p-4`;

const Overview = ({ data }: OverviewProps) => {
  return (
    <section className={`${STYLE_SECTION} bg-gradient-to-b from-background to-transparent`}>
      <div className={STYLE_GENERAL_CONTAINER}>
        <h2 className="text-3xl font-bold mb-4">{data.title}</h2>
        <p className="text-tertiary mb-12">{data.content}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <OverviewCard
            icon={FaProjectDiagram}
            title="Projects"
            description={data.cardDescriptions.projects}
            path={ProjectsRoute.path}
          />
          <OverviewCard
            icon={FaUser}
            title="About"
            description={data.cardDescriptions.about}
            path={AboutRoute.path}
          />
          <OverviewCard
            icon={FaEnvelope}
            title="Contact"
            description={data.cardDescriptions.contact}
            path={ContactRoute.path}
          />
        </div>
      </div>
    </section>
  );
};

export default Overview;
