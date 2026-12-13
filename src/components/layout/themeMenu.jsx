import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

// Ui Library Imports
import { ActionIcon, ColorSwatch, Group, Popover, SegmentedControl, Stack, Text } from '@mantine/core';

// Local Imports
import { IconFont } from '@/components/icon';
import { THEMES } from '@/theme';
import { selectedTheme, selectedUrduFont, setTheme, setUrduFont } from '@/store/slices/uiSlice';
//----------------------------------------------

// Swatch shown beside each theme's name: [surface, accent]
const SWATCHES = {
    nawishta: ['#f3ead8', '#163831'],
    white: ['#ffffff', '#2f6fdb'],
    dark: ['#0b0e14', '#5b9bf0'],
    sunny: ['#ece2cb', '#b5451b'],
    solarised: ['#11282b', '#e08a4a'],
};

// The site theme — Nawishta, or one of vajehyab.com's four looks (White/Dark/Sunny/Solarised) —
// and the Urdu typeface, both remembered in local storage. Each theme fixes its own light/dark
// colour scheme, so picking a theme here is also the only light/dark control in the app.
const ThemeMenu = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const theme = useSelector(selectedTheme);
    const urduFont = useSelector(selectedUrduFont);

    return (
        <Popover position="top-end" shadow="md" withinPortal>
            <Popover.Target>
                <ActionIcon variant="default" size="lg" radius="md" aria-label={t('appearance.title')}>
                    <IconFont height={20} />
                </ActionIcon>
            </Popover.Target>
            <Popover.Dropdown>
                <Stack gap="md" miw={240}>
                    <div>
                        <Text fw={600} size="sm" mb="xs">{t('appearance.theme')}</Text>
                        <SegmentedControl
                            fullWidth
                            orientation="vertical"
                            value={theme}
                            onChange={(value) => dispatch(setTheme(value))}
                            data={THEMES.map((value) => ({
                                value,
                                label: (
                                    <Group gap="xs" wrap="nowrap">
                                        {SWATCHES[value].map((color) => (
                                            <ColorSwatch key={color} color={color} size={14} withShadow />
                                        ))}
                                        <Text size="sm">{t(`appearance.themes.${value}`)}</Text>
                                    </Group>
                                ),
                            }))}
                        />
                    </div>
                    <div>
                        <Text fw={600} size="sm" mb="xs">{t('appearance.urduFont')}</Text>
                        <SegmentedControl
                            fullWidth
                            value={urduFont}
                            onChange={(value) => dispatch(setUrduFont(value))}
                            data={[
                                { value: 'nastaleeq', label: t('appearance.nastaleeq') },
                                { value: 'naskh', label: t('appearance.naskh') },
                            ]}
                        />
                    </div>
                </Stack>
            </Popover.Dropdown>
        </Popover>
    );
};

export default ThemeMenu;
