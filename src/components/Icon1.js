import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { byPrefixAndName } from '@awesome.me/kit-KIT_CODE/icons'

function Icon1() {
  return (
    <div>
      {/* Font Awesome Icon */}
      <FontAwesomeIcon icon={byPrefixAndName.fas['house']} />
      <FontAwesomeIcon icon={byPrefixAndName.far['circle-user']} />

      {/* Custom Icon */}
      <FontAwesomeIcon icon={byPrefixAndName.fak['my-icon']} />
    </div>
  );
}

export default Icon1;