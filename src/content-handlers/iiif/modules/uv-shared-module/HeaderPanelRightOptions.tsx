import React from "react";
import Button from "./Button";
import { IIIFEvents } from "../../IIIFEvents";
import { IIIFExtensionHost } from "../../IIIFExtensionHost";
import { IExtension } from "./IExtension";
import { HeaderPanelContent, HeaderPanelOptions } from "../../BaseConfig";
import {
  Bookmark,
  Download,
  ExitFullScreen,
  FullScreen,
  Settings,
  Share,
} from "./Icons";
import { Documents } from "../../Utils";
import { Events } from "../../../../Events";

interface Props {
  extensionHost: IIIFExtensionHost;
  extension: IExtension;
  options: HeaderPanelOptions;
  content: HeaderPanelContent;
}

const HeaderPanelRightOptions: React.FC<Props> = ({
  extensionHost,
  extension,
  options,
  content,
}) => {
  const locales = extension.data.locales;
  const showLocale =
    options.localeToggleEnabled === true &&
    !!locales &&
    locales.length > 1 &&
    !extension.isMobileMetric();
  const alternateLocale = showLocale ? extension.getAlternateLocale() : null;
  const localeCode = alternateLocale?.name.split("-")[0].toUpperCase();

  const showHelp = !!(options.helpEnabled && options.helpUrl);
  const showSettings = options.settingsButtonEnabled !== false;
  const showDownload = options.downloadEnabled !== false;
  const showBookmark = options.bookmarkEnabled === true;
  // Only shows when embedded: opens the item in the full viewer
  const showOpen = options.openEnabled === true && Documents.isInIFrame();
  const showFeedback = options.feedbackEnabled === true;
  const showShare =
    options.shareEnabled !== false && extension.helper.isUIEnabled("share");
  const showEmbed =
    options.embedEnabled === true && extension.helper.isUIEnabled("embed");
  const showFullScreen =
    options.fullscreenEnabled !== false && Documents.supportsFullscreen();

  const isFullScreen = extension.isFullScreen();

  // The far right button gets its tooltip aligned to the end so it doesn't run off the edge of the viewer
  const visibleButtons = [
    alternateLocale && "locale",
    showHelp && "help",
    showDownload && "download",
    showBookmark && "bookmark",
    showSettings && "settings",
    showOpen && "open",
    showShare && "share",
  ].filter(Boolean);
  const alignFor = (name: string) =>
    visibleButtons.at(-1) === name ? "end" : "center";

  return (
    <>
      {showEmbed && (
        <Button
          className="embed"
          label={content.embed}
          tooltipAlign={alignFor("embed")}
          onClick={(e) => {
            const el = e.currentTarget;
            extensionHost.publish(IIIFEvents.SHOW_EMBED_DIALOGUE, el);
          }}
        >
          E{/* JM todo: embed icon */}
        </Button>
      )}
      {showShare && (
        <Button
          className="share"
          label={content.share}
          tooltipAlign={alignFor("share")}
          onClick={(e) => {
            const el = e.currentTarget;
            extensionHost.publish(IIIFEvents.SHOW_SHARE_DIALOGUE, el);
          }}
        >
          <Share />
        </Button>
      )}
      {showFeedback && (
        <Button
          className="feedback"
          label={content.feedback}
          tooltipAlign={alignFor("feedback")}
          onClick={() => extensionHost.publish(IIIFEvents.FEEDBACK)}
        >
          F{/* JM todo: feedback icon */}
        </Button>
      )}
      {showOpen && (
        <Button
          className="open"
          label={content.open}
          tooltipAlign={alignFor("open")}
          onClick={() => extensionHost.publish(IIIFEvents.OPEN)}
        >
          0{/* JM todo: open icon */}
        </Button>
      )}
      {showBookmark && (
        <Button
          className="bookmark"
          label={content.bookmark}
          tooltipAlign={alignFor("bookmark")}
          onClick={() => extensionHost.publish(IIIFEvents.BOOKMARK)}
        >
          <Bookmark />
        </Button>
      )}
      {showDownload && (
        <Button
          className="download"
          label={content.download}
          tooltipAlign={alignFor("download")}
          onClick={(e) => {
            const el = e.currentTarget;
            extensionHost.publish(IIIFEvents.SHOW_DOWNLOAD_DIALOGUE, el);
          }}
        >
          <Download />
        </Button>
      )}
      {alternateLocale && (
        <Button
          className="localeToggle"
          label={`${alternateLocale.label} (${localeCode})`}
          tooltipAlign={alignFor("locale")}
          lang={alternateLocale.name}
          onClick={() => extension.changeLocale(alternateLocale.name)}
        >
          {localeCode}
        </Button>
      )}
      {showHelp && (
        <Button
          className="help"
          label={content.help}
          tooltipAlign={alignFor("help")}
          onClick={() =>
            window.open(options.helpUrl, "_blank", "noopener,noreferrer")
          }
        >
          {/* JM todo: replace with new Help svg icon */}
          <i className="uv-icon-help" aria-hidden="true" />
        </Button>
      )}
      {showSettings && (
        <Button
          className="settings"
          label={content.settings}
          tooltipAlign={alignFor("settings")}
          onClick={(e) => {
            const el = e.currentTarget;
            extensionHost.publish(IIIFEvents.SHOW_SETTINGS_DIALOGUE, el);
          }}
        >
          <Settings />
        </Button>
      )}
      {showFullScreen && (
        <Button
          className={isFullScreen ? "exitFullscreen" : "fullScreen"}
          label={isFullScreen ? content.exitFullScreen : content.fullScreen}
          tooltipAlign={alignFor("fullScreen")}
          onClick={() => extensionHost.publish(Events.TOGGLE_FULLSCREEN)}
        >
          {isFullScreen ? <ExitFullScreen /> : <FullScreen />}
        </Button>
      )}
    </>
  );
};

export default HeaderPanelRightOptions;
