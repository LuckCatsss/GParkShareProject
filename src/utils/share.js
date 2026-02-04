export const buildShareLink = ({ contentId, sharerId, channel }) => {
  const url = new URL(window.location.origin + '/s/share-' + contentId)
  url.searchParams.set('contentId', contentId)
  url.searchParams.set('sharerId', sharerId)
  url.searchParams.set('channel', channel)
  return url.toString()
}

export const getChannelLabel = (channel) => {
  const mapping = {
    inside_friend: '好友',
    inside_group: '群',
    community: '社区',
    external: '站外',
    copy: '复制链接'
  }
  return mapping[channel] || '未知'
}
