import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

// ui library
import {
    Container,
    Title,
    Button,
    Text,
    SimpleGrid,
    Card,
    ThemeIcon,
    Group,
    Stack,
    Box,
    Anchor,
    Badge,
} from '@mantine/core';

// Local imports
import classes from './homePage.module.css';
import {
    HeroIllustration,
    FloatingFeather,
    FloatingBook,
    FloatingStar,
    ReadingIllustration,
    FlourishDivider,
} from './homeIllustrations';
import {
    IconBook,
    IconLibraryEditor,
    IconApps,
    IconFeather,
    IconBrandGithub,
    IconSwitchHorizontal,
    IconDictionary,
    IconFont,
    IconTools,
    IconArrowRight,
    IconDeviceDesktop,
} from '@/components/icon';
import {
    LIBRARIES_URL,
    LIBRARY_EDITOR_URL,
    DICTIONARY_URL,
    FONTS_URL,
    TOOLS_URL,
    GITHUB_ORG_URL,
} from '@/config';

// ------------------------------------------------------------------

const HomePage = () => {
    const { t } = useTranslation();

    const products = [
        {
            key: 'library',
            icon: IconBook,
            href: LIBRARIES_URL,
            internal: false,
        },
        {
            key: 'editor',
            icon: IconLibraryEditor,
            href: LIBRARY_EDITOR_URL,
            internal: false,
        },
        {
            key: 'maktaba',
            icon: IconApps,
            href: '/maktaba',
            internal: true,
        },
    ];

    const features = [
        { key: 'typography', icon: IconFont },
        { key: 'poetry', icon: IconFeather },
        { key: 'openSource', icon: IconBrandGithub },
        { key: 'localFirst', icon: IconDeviceDesktop },
        { key: 'crossPlatform', icon: IconSwitchHorizontal },
    ];

    const tools = [
        { key: 'fonts', icon: IconFont, href: FONTS_URL },
        { key: 'dictionaries', icon: IconDictionary, href: DICTIONARY_URL },
        { key: 'tools', icon: IconTools, href: TOOLS_URL },
    ];

    return (<>
        {/* Hero */}
        <div className={classes.hero}>
            <div className={classes.heroGlow} />
            <Box className={`${classes.heroFloat} ${classes.heroFloatOne}`}><FloatingFeather /></Box>
            <Box className={`${classes.heroFloat} ${classes.heroFloatTwo}`}><FloatingStar /></Box>
            <Box className={`${classes.heroFloat} ${classes.heroFloatThree}`}><FloatingBook /></Box>
            <Box className={`${classes.heroFloat} ${classes.heroFloatFour}`}><FloatingStar /></Box>

            <Container size="lg" className={classes.heroInner}>
                <div className={classes.heroText}>
                    <Badge
                        variant="light"
                        color="var(--gold-soft)"
                        size="lg"
                        radius="xl"
                        className={classes.heroBadge}
                    >
                        {t('home.hero.badge')}
                    </Badge>
                    <Title className={classes.headline}>
                        {t('home.hero.title')}
                    </Title>
                    <Text size="lg" className={classes.headlineSubhead}>
                        {t('home.hero.subhead')}
                    </Text>
                    <Group mt="xl" gap="md">
                        <Button size="lg" radius="xl" color="var(--gold)" component={Link} to={LIBRARIES_URL}>
                            {t('home.hero.browseLibrary')}
                        </Button>
                        <Button size="lg" radius="xl" variant="outline" color="var(--gold-soft)" className={classes.heroOutlineBtn} component={Link} to={LIBRARY_EDITOR_URL}>
                            {t('home.hero.tryEditor')}
                        </Button>
                        <Button size="lg" radius="xl" variant="outline" color="var(--gold-soft)" className={classes.heroOutlineBtn} component={Link} to="/maktaba">
                            {t('home.hero.getMaktaba')}
                        </Button>
                    </Group>
                    <Text mt="lg" className={classes.heroGithubLine}>
                        <Anchor href={GITHUB_ORG_URL} target="_blank" rel="noreferrer" c="var(--gold-soft)">
                            {t('home.mission.githubLink')}
                        </Anchor>
                    </Text>
                </div>

                <div className={classes.heroArt}>
                    <HeroIllustration />
                </div>
            </Container>
        </div>

        {/* Products showcase */}
        <div className={classes.carouselSection}>
            <Container size="lg">
                <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" className={classes.productsGrid}>
                    {products.map(({ key, icon: Icon, href, internal }) => (
                        <Card key={key} radius="lg" padding="xl" className={classes.carouselCard}>
                            <div className={classes.carouselBlob} />
                            <Badge variant="light" color="gray" size="lg" radius="sm" className={classes.carouselBadge}>
                                {t(`home.products.${key}.badge`)}
                            </Badge>
                            <ThemeIcon size={64} radius="xl" className={classes.carouselIcon} mt="lg">
                                <Icon size={32} stroke={1.5} />
                            </ThemeIcon>
                            <Title order={2} mt="md">
                                {t(`home.products.${key}.title`)}
                            </Title>
                            <Text c="dimmed" mt="xs" className={classes.carouselDescription}>
                                {t(`home.products.${key}.description`)}
                            </Text>
                            <Button
                                mt="lg"
                                radius="xl"
                                component={internal ? Link : 'a'}
                                to={internal ? href : undefined}
                                href={internal ? undefined : href}
                                rightSection={<IconArrowRight size={16} stroke={1.5} />}
                            >
                                {t(`home.products.${key}.seeCta`)}
                            </Button>
                        </Card>
                    ))}
                </SimpleGrid>
            </Container>
        </div>

        {/* Feature highlights */}
        <Container size="lg" py="xl" className={classes.section}>
            <Group justify="center" mb="xl">
                <FlourishDivider />
            </Group>
            <div className={classes.featuresLayout}>
                <div className={classes.featuresArt}>
                    <ReadingIllustration />
                </div>
                <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="lg" className={classes.featuresGrid}>
                    {features.map(({ key, icon: Icon }) => (
                        <Card key={key} padding="lg" radius="lg" className={classes.featureCard}>
                            <ThemeIcon size={44} radius="xl" className={classes.featureIcon}>
                                <Icon size={22} stroke={1.5} />
                            </ThemeIcon>
                            <Text size="sm" mt="sm" className={classes.featureText}>{t(`home.features.${key}`)}</Text>
                        </Card>
                    ))}
                </SimpleGrid>
            </div>
        </Container>

        {/* Tools & Resources */}
        <Container size="lg" py="xl" className={classes.section}>
            <Text ta="center" fw={600} size="sm" tt="uppercase" c="dimmed" mb="md">
                {t('home.tools.heading')}
            </Text>
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
                {tools.map(({ key, icon: Icon, href }) => (
                    <Anchor key={key} href={href} underline="never" className={classes.toolCard}>
                        <Group gap="sm" wrap="nowrap">
                            <ThemeIcon size={36} radius="md" className={classes.toolIcon}>
                                <Icon size={18} stroke={1.5} />
                            </ThemeIcon>
                            <Box>
                                <Text fw={500} size="sm">{t(`home.tools.${key}.title`)}</Text>
                                <Text c="dimmed" size="xs">{t(`home.tools.${key}.description`)}</Text>
                            </Box>
                        </Group>
                    </Anchor>
                ))}
            </SimpleGrid>
        </Container>

        {/* Open source / community */}
        <Container size="sm" py="xl" className={classes.communitySection}>
            <Card radius="lg" padding="xl" className={classes.communityCard}>
                <Stack align="center" ta="center" gap="sm">
                    <ThemeIcon size={48} radius="xl" className={classes.communityIcon}>
                        <IconBrandGithub size={26} stroke={1.5} />
                    </ThemeIcon>
                    <Title order={3}>{t('home.community.heading')}</Title>
                    <Text c="dimmed" size="sm" maw={420}>{t('home.community.text')}</Text>
                    <Button
                        variant="outline"
                        radius="xl"
                        component="a"
                        href={GITHUB_ORG_URL}
                        target="_blank"
                        rel="noreferrer"
                        leftSection={<IconBrandGithub size={16} stroke={1.5} />}
                        mt="xs"
                    >
                        {t('home.community.cta')}
                    </Button>
                </Stack>
            </Card>
        </Container>
    </>);
}

export default HomePage;
