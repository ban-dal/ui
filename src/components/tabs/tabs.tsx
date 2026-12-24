import { Tabs as Base } from "@base-ui/react/tabs"
import { part } from "../shared/part"
import { tabsStyles as css } from "./styles"

export const Tabs = part(Base.Root, "tabs", css.root)
/** 방향키로 이동한 탭을 바로 연다. 패널을 불러오는 데 시간이 걸리면 `activateOnFocus={false}`를 쓴다. */
export const TabsList = part(Base.List, "tabs-list", css.list, { activateOnFocus: true })
export const TabsTab = part(Base.Tab, "tabs-tab", css.tab)
export const TabsIndicator = part(Base.Indicator, "tabs-indicator")
export const TabsPanel = part(Base.Panel, "tabs-panel", css.panel)
