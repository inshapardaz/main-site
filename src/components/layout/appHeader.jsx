import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Ui Library Imports
import {
    Group,
    Divider,
    Container,
    Burger,
    Drawer,
    ScrollArea,
    rem,
    Title,
} from '@mantine/core';

import { useDisclosure } from '@mantine/hooks';

// Local Imports
import classes from './appHeader.module.css';

import Profile from './profile';
import Logo from '../logo';
import { IconBook, IconLibraryEditor, IconDictionary, IconApps, IconTools } from '../icon';
import { LIBRARIES_URL, LIBRARY_EDITOR_URL, DICTIONARY_URL, TOOLS_URL } from "@/config";

//----------------------------------------------

const NAV_ITEMS = [
    { key: 'libraries', href: LIBRARIES_URL, icon: IconBook },
    { key: 'editor', href: LIBRARY_EDITOR_URL, icon: IconLibraryEditor },
    { key: 'dictionaries', href: DICTIONARY_URL, icon: IconDictionary },
    { key: 'maktaba', href: '/maktaba', icon: IconApps },
    { key: 'tools', href: TOOLS_URL, icon: IconTools },
];

const AppHeader = () => {
    const { t } = useTranslation();
    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);

    return (
        <header className={classes.header}>
            <Container size="lg" className={classes.inner}>
                <Link to="/" className={classes.brand}>
                    <Logo />
                    <Title order={4} className={classes.brandEn}>{t('app')}</Title>
                </Link>

                <Group gap={5} visibleFrom="sm">
                    {NAV_ITEMS.map(({ key, href, icon: Icon }) => (
                        <Link key={key} to={href} className={classes.link}>
                            <Icon size={16} className={classes.navIcon} />
                            {t(`header.${key}`)}
                        </Link>
                    ))}
                </Group>

                <Group visibleFrom="sm" gap="sm" wrap="nowrap">
                    <Profile />
                </Group>

                <Burger color="var(--nw-chrome-fg)" opened={drawerOpened} onClick={toggleDrawer} hiddenFrom="sm" size="sm" aria-label="Toggle navigation" />
            </Container>

            <Drawer
                opened={drawerOpened}
                onClose={closeDrawer}
                size="100%"
                padding="md"
                title={t('app')}
                hiddenFrom="sm"
                zIndex={1000000}
            >
                <ScrollArea h={`calc(100vh - ${rem(80)})`} mx="-md">
                    <Divider my="sm" />

                    {NAV_ITEMS.map(({ key, href, icon: Icon }) => (
                        <Link key={key} to={href} className={classes.drawerLink} onClick={closeDrawer}>
                            <Icon size={18} className={classes.navIcon} />
                            {t(`header.${key}`)}
                        </Link>
                    ))}

                    <Divider my="sm" />

                    <Group justify="center" grow pb="xl" px="md">
                        <Profile />
                    </Group>
                </ScrollArea>
            </Drawer>
        </header>
    );
}

export default AppHeader;
