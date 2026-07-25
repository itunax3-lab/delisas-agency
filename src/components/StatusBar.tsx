import { IconBattery, IconSignal, IconWifi } from '../icons'

export function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="icons">
        <IconSignal />
        <IconWifi />
        <IconBattery />
      </div>
    </div>
  )
}
