<xml xmlns="https://developers.google.com/blockly/xml">
  <block type="cairo_led_module" x="40" y="40">
    <field name="PORT">1</field>
    <field name="COLOR">RED</field>
    <field name="LED_STATE">LED_ON</field>
    <field name="BRIGHTNESS">100</field>
    <next>
      <block type="delay_function">
        <field name="milliseconds">500</field>
        <next>
          <block type="cairo_led_module">
            <field name="PORT">1</field>
            <field name="COLOR">RED</field>
            <field name="LED_STATE">LED_OFF</field>
            <field name="BRIGHTNESS">100</field>
            <next>
              <block type="delay_function">
                <field name="milliseconds">500</field>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
